#!/bin/bash
set -euo pipefail

# Git publish script for drvertify project
# Safely publishes to GitHub with secret detection and proper .gitignore

ROOT=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
cd "$ROOT"

echo "🔍 Checking for secrets in tracked files..."

# Search for obvious secrets in project files only (skip system directories)
SECRET_MATCHES=""
if [ -d "apps" ] || [ -f "package.json" ] || [ -f "docker-compose.yml" ]; then
    # We're in the project directory, search safely
    for file in $(find . -maxdepth 3 -type f \( -name "*.py" -o -name "*.js" -o -name "*.ts" -o -name "*.tsx" -o -name "*.json" -o -name "*.md" -o -name "*.txt" -o -name "*.sh" \) ! -path "./.git/*" ! -path "./node_modules/*" ! -path "./venv/*" ! -path "./.venv/*" ! -path "./apps/frontend/dist/*" ! -path "./*/__pycache__/*" ! -path "./*/venv/*" ! -path "./*/.venv/*" 2>/dev/null); do
        if grep -q -E 'sk-[A-Za-z0-9_-]{20,}|OPENAI_API_KEY|JWT_SECRET' "$file" 2>/dev/null; then
            SECRET_MATCHES="${SECRET_MATCHES}$(grep -n -E 'sk-[A-Za-z0-9_-]{20,}|OPENAI_API_KEY|JWT_SECRET' "$file" 2>/dev/null || true)\n"
        fi
    done
fi

if [ -n "$SECRET_MATCHES" ]; then
    echo "❌ SECURITY WARNING: Potential secrets found in tracked files:"
    echo "$SECRET_MATCHES"
    echo ""
    echo "Please remove these secrets before publishing. They should only be in .env files."
    echo "If these are false positives, add them to .gitignore or use different variable names."
    exit 1
fi

echo "✅ No secrets detected in tracked files"

# Ensure .gitignore exists
if [ ! -f .gitignore ]; then
    echo "📝 Creating .gitignore..."
    cat > .gitignore << 'EOF'
# node / vite
node_modules/
.pnpm-store/
apps/frontend/dist/
*.log
npm-debug.log*
yarn-error.log*
.parcel-cache/
.vite/
# python
__pycache__/
*.pyc
.venv/
venv/
# env & secrets
.env
.env.*
apps/backend/.env
apps/frontend/.env
# docker & volumes
pgdata/
logs/
# os/editor
.DS_Store
.idea/
.vscode/
# misc
*.zip
*.tar
*.tar.gz
EOF
else
    echo "✅ .gitignore already exists"
fi

# Initialize git if needed
if [ ! -d .git ]; then
    echo "🔧 Initializing git repository..."
    git init
fi

# Configure git user
git config user.name  "${GIT_USER:-drvertify-bot}"
git config user.email "${GIT_EMAIL:-dev@drvertify.local}"

# Add project files only (avoid system directories)
echo "📦 Adding project files to git..."
git add .gitignore README.md scripts/ apps/ docker-compose*.yml package*.json Makefile DEVELOPMENT.md env.example init.sql infra/ nginx/ figma/ packages/ start-dev.sh deploy.sh 2>/dev/null || true

# Check if there are changes to commit
if git diff --cached --quiet; then
    echo "ℹ️  Nothing to commit."
else
    echo "💾 Creating commit..."
    git commit -m "first"
fi

# Set up remote
ORIGIN_URL="git@github.com:pedrammokarrami/drvertify.git"
if [ -n "${GITHUB_TOKEN:-}" ]; then
    ORIGIN_URL="https://${GITHUB_TOKEN}@github.com/pedrammokarrami/drvertify.git"
    echo "🔑 Using GitHub token for authentication"
else
    echo "🔑 Using SSH authentication (ensure SSH keys are configured)"
fi

if git remote | grep -qx origin; then
    git remote set-url origin "$ORIGIN_URL"
else
    git remote add origin "$ORIGIN_URL"
fi

# Set up branch and push
DEFAULT_BRANCH="${BRANCH:-main}"
echo "🌿 Setting up branch: $DEFAULT_BRANCH"
git checkout -B "$DEFAULT_BRANCH"

# Decide push mode
if [ "${FORCE_PUSH:-false}" = "true" ]; then
    echo "🚀 Force pushing to origin..."
    git push -u origin "$DEFAULT_BRANCH" --force
else
    echo "🚀 Pushing to origin..."
    git push -u origin "$DEFAULT_BRANCH"
fi

echo "✅ Published to $ORIGIN_URL (branch $DEFAULT_BRANCH)"
echo ""
echo "🎉 Repository successfully published to GitHub!"
echo "   URL: https://github.com/pedrammokarrami/drvertify.git"
echo "   Branch: $DEFAULT_BRANCH"
