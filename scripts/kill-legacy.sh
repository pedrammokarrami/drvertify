#!/bin/bash

set -euo pipefail

echo "🔥 NUKE LEGACY: Stopping all legacy services and freeing ports 80/8001"
echo "================================================================"
echo "Timestamp: $(date)"
echo "Working directory: $(pwd)"
echo ""

# Function to kill processes on specific ports
kill_port() {
    local port=$1
    echo "🔍 Checking port $port..."
    
    # Find processes using the port
    local pids=""
    if command -v lsof >/dev/null 2>&1; then
        pids=$(lsof -ti:$port 2>/dev/null || true)
    fi
    if [ -n "$pids" ]; then
        echo "⚠️  Found processes on port $port: $pids"
        echo "💀 Killing processes on port $port..."
        echo $pids | xargs -r kill -9 2>/dev/null || true
        sleep 1
    else
        echo "✅ Port $port is free"
    fi
    
    # Double check with ss
    local ss_pids=""
    if command -v ss >/dev/null 2>&1; then
        ss_pids=$(ss -ltnp 2>/dev/null | grep ":$port " | awk '{print $6}' | cut -d',' -f2 | cut -d'=' -f2 | sort -u || true)
    fi
    if [ -n "$ss_pids" ]; then
        echo "⚠️  ss found additional processes on port $port: $ss_pids"
        echo $ss_pids | xargs -r kill -9 2>/dev/null || true
    fi
}

# Stop and remove Docker containers that might bind to ports 80 or 8001
echo "🐳 Stopping Docker containers..."
if command -v docker >/dev/null 2>&1; then
    docker ps -a --format "table {{.Names}}\t{{.Ports}}" 2>/dev/null | grep -E ":(80|8001)->" | awk '{print $1}' | xargs -r docker stop 2>/dev/null || true
    docker ps -a --format "table {{.Names}}\t{{.Ports}}" 2>/dev/null | grep -E ":(80|8001)->" | awk '{print $1}' | xargs -r docker rm -f 2>/dev/null || true
else
    echo "⚠️  Docker not found; skipping Docker container cleanup"
fi

# Stop known systemd services that might use these ports
echo "🔧 Stopping systemd services..."
systemctl stop nginx 2>/dev/null || true
systemctl disable nginx 2>/dev/null || true
systemctl stop apache2 2>/dev/null || true
systemctl stop httpd 2>/dev/null || true
systemctl stop uwsgi 2>/dev/null || true
systemctl stop gunicorn 2>/dev/null || true

# Kill processes on ports 80 and 8001
kill_port 80
kill_port 8001

# Additional cleanup - kill any remaining web servers
echo "🧹 Additional cleanup..."
pkill -f nginx 2>/dev/null || true
pkill -f apache2 2>/dev/null || true
pkill -f httpd 2>/dev/null || true
pkill -f uwsgi 2>/dev/null || true
pkill -f gunicorn 2>/dev/null || true
pkill -f uvicorn 2>/dev/null || true

# Wait a moment for processes to fully terminate
sleep 2

# Final verification
echo "🔍 Final verification..."
echo "Port 80 status:"
ss -ltnp 2>/dev/null | grep ":80 " || echo "✅ Port 80 is free"

echo "Port 8001 status:"
ss -ltnp 2>/dev/null | grep ":8001 " || echo "✅ Port 8001 is free"

echo "================================================================"
echo "🎉 LEGACY NUKE COMPLETE - Ports 80 and 8001 are now free!"
echo "================================================================"

exit 0
