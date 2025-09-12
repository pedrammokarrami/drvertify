import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Zap, Shield, Star } from 'lucide-react';

interface ProgressData {
  label: string;
  value: number;
  color: string;
  icon: React.ElementType;
}

interface UpdateNotification {
  message: string;
  type: 'stat' | 'progress';
}

export function AnalyticsPanel() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [notification, setNotification] = useState<UpdateNotification | null>(null);
  const [progressData, setProgressData] = useState<ProgressData[]>([
    { label: 'XP', value: 0, color: 'from-cyan-400 to-blue-500', icon: TrendingUp },
    { label: 'HP', value: 0, color: 'from-green-400 to-emerald-500', icon: Shield },
    { label: 'MP', value: 0, color: 'from-purple-400 to-violet-500', icon: Zap },
    { label: 'SP', value: 0, color: 'from-yellow-400 to-orange-500', icon: Star },
  ]);

  // Simulate progress updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Trigger progress update every 8-12 seconds
      if (Math.random() > 0.3) return;

      const updates = [
        { message: 'INT +6', type: 'stat' as const },
        { message: 'PROGRESS UPDATED', type: 'progress' as const },
        { message: 'AGI +4', type: 'stat' as const },
        { message: 'LEVEL UP!', type: 'progress' as const },
        { message: 'STR +8', type: 'stat' as const },
      ];

      const randomUpdate = updates[Math.floor(Math.random() * updates.length)];
      
      // Show notification and expand panel
      setNotification(randomUpdate);
      setIsExpanded(true);

      // Update progress values
      setProgressData(prev => prev.map(item => ({
        ...item,
        value: Math.min(100, item.value + Math.floor(Math.random() * 15) + 5)
      })));

      // Hide notification after 2 seconds
      setTimeout(() => {
        setNotification(null);
      }, 2000);

      // Collapse panel after 3 seconds
      setTimeout(() => {
        setIsExpanded(false);
      }, 3000);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Main Panel */}
      <motion.div
        className="relative h-96 backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-2xl overflow-hidden"
        animate={{ 
          width: isExpanded ? 360 : 60,
        }}
        transition={{ 
          duration: 0.8, 
          ease: [0.22, 1, 0.36, 1] 
        }}
      >
        {/* Holographic corner accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-cyan-400/40" />
        <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-cyan-400/40" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-cyan-400/40" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-cyan-400/40" />

        {/* Ambient glow */}
        <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/10 via-transparent to-purple-400/10 rounded-2xl blur-sm" />
        
        {/* Collapsed state indicator */}
        <AnimatePresence>
          {!isExpanded && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-8 h-8 border-2 border-cyan-400/30 rounded-full flex items-center justify-center mb-2">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="w-1 h-16 bg-gradient-to-b from-cyan-400/50 to-transparent rounded-full" />
              <div className="w-1 h-16 bg-gradient-to-b from-transparent to-purple-400/50 rounded-full" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Expanded content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              className="p-6 h-full flex flex-col"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {/* Header */}
              <motion.div
                className="mb-6"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-sm text-cyan-400 font-mono mb-1">NEURAL ANALYTICS</h3>
                <p className="text-xs text-gray-400 font-mono">System Performance</p>
              </motion.div>

              {/* Progress Rings Grid */}
              <div className="grid grid-cols-2 gap-6 flex-1">
                {progressData.map((item, index) => (
                  <motion.div
                    key={item.label}
                    className="flex flex-col items-center"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                  >
                    {/* Progress Ring */}
                    <div className="relative w-20 h-20 mb-3">
                      {/* Background ring */}
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="rgba(107, 114, 128, 0.2)"
                          strokeWidth="2"
                        />
                      </svg>
                      
                      {/* Progress ring */}
                      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <motion.path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="url(#gradient)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeDasharray="100 100"
                          initial={{ strokeDashoffset: 100 }}
                          animate={{ strokeDashoffset: 100 - item.value }}
                          transition={{ duration: 1.5, delay: 0.5 + index * 0.1 }}
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="rgb(6, 182, 212)" />
                            <stop offset="100%" stopColor="rgb(147, 51, 234)" />
                          </linearGradient>
                        </defs>
                      </svg>

                      {/* Rotating light sweep */}
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: `conic-gradient(from 0deg, transparent 0deg, rgba(6, 182, 212, 0.8) 10deg, transparent 20deg)`
                        }}
                        animate={{ rotate: 360 }}
                        transition={{ 
                          duration: 3, 
                          repeat: Infinity, 
                          ease: "linear",
                          delay: index * 0.2
                        }}
                      />

                      {/* Center content */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <item.icon className="w-4 h-4 text-cyan-400 mb-1" />
                        <motion.span
                          className="text-xs text-gray-100 font-mono"
                          key={item.value}
                          initial={{ scale: 1.2, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          {item.value}%
                        </motion.span>
                      </div>
                    </div>

                    {/* Label */}
                    <span className="text-xs text-gray-300 font-mono">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Notification */}
        <AnimatePresence>
          {notification && (
            <motion.div
              className="absolute -top-16 left-1/2 -translate-x-1/2 px-4 py-2 backdrop-blur-xl bg-cyan-400/20 border border-cyan-400/40 rounded-lg shadow-2xl"
              initial={{ y: 20, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Holographic glow */}
              <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/30 to-purple-400/30 rounded-lg blur-sm" />
              
              <div className="relative flex items-center gap-2">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                <span className="text-sm text-cyan-300 font-mono">
                  {notification.message}
                </span>
              </div>

              {/* Notification tail */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-cyan-400/40" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}