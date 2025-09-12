import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

const progressData = [
  { label: 'XP', value: 75, color: 'cyan' },
  { label: 'HP', value: 85, color: 'green' },
  { label: 'MP', value: 60, color: 'blue' },
  { label: 'SP', value: 92, color: 'purple' },
];

export function SidePanel() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [progressUpdated, setProgressUpdated] = useState(false);

  // Simulate progress updates
  useEffect(() => {
    const timer = setTimeout(() => {
      setProgressUpdated(true);
      setIsExpanded(true);
    }, 3000); // Expand after 3 seconds to demonstrate the animation

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="h-full relative"
      initial={{ x: 100, opacity: 0 }}
      animate={{ 
        x: 0, 
        opacity: 1,
        width: isExpanded ? 280 : 64
      }}
      transition={{ 
        x: { duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: 0.8, delay: 0.6 },
        width: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
      }}
    >
      <div className="h-full backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-2xl relative overflow-hidden">
        {/* Holographic overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-blue-400/10 rounded-2xl" />
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            boxShadow: 'inset 0 0 40px rgba(6, 182, 212, 0.1), 0 0 40px rgba(6, 182, 212, 0.2)',
          }}
        />

        {/* Neon edges */}
        <div className="absolute top-0 left-0 w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent" />
        <div className="absolute top-0 right-0 w-8 h-0.5 bg-gradient-to-l from-cyan-400 to-transparent" />
        <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent" />
        <div className="absolute bottom-0 right-0 w-8 h-0.5 bg-gradient-to-l from-cyan-400 to-transparent" />
        
        <div className="absolute top-0 left-0 w-0.5 h-8 bg-gradient-to-b from-cyan-400 to-transparent" />
        <div className="absolute top-0 right-0 w-0.5 h-8 bg-gradient-to-b from-cyan-400 to-transparent" />
        <div className="absolute bottom-0 left-0 w-0.5 h-8 bg-gradient-to-t from-cyan-400 to-transparent" />
        <div className="absolute bottom-0 right-0 w-0.5 h-8 bg-gradient-to-t from-cyan-400 to-transparent" />

        {/* Collapsed State - Narrow indicator bar */}
        {!isExpanded && (
          <motion.div
            className="h-full flex flex-col items-center justify-center gap-4 p-4"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {progressData.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="w-4 h-4 rounded-full border-2 relative"
                style={{
                  borderColor: 
                    stat.color === 'cyan' ? '#06b6d4' :
                    stat.color === 'green' ? '#10b981' :
                    stat.color === 'blue' ? '#3b82f6' : '#8b5cf6'
                }}
                animate={{
                  boxShadow: [
                    `0 0 4px ${stat.color === 'cyan' ? '#06b6d4' : stat.color === 'green' ? '#10b981' : stat.color === 'blue' ? '#3b82f6' : '#8b5cf6'}40`,
                    `0 0 12px ${stat.color === 'cyan' ? '#06b6d4' : stat.color === 'green' ? '#10b981' : stat.color === 'blue' ? '#3b82f6' : '#8b5cf6'}60`,
                    `0 0 4px ${stat.color === 'cyan' ? '#06b6d4' : stat.color === 'green' ? '#10b981' : stat.color === 'blue' ? '#3b82f6' : '#8b5cf6'}40`,
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
              >
                <motion.div
                  className="absolute inset-1 rounded-full"
                  style={{
                    backgroundColor: 
                      stat.color === 'cyan' ? '#06b6d4' :
                      stat.color === 'green' ? '#10b981' :
                      stat.color === 'blue' ? '#3b82f6' : '#8b5cf6'
                  }}
                  animate={{
                    opacity: [0.3, 0.8, 0.3]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Expanded State - Full progress rings */}
        {isExpanded && (
          <motion.div
            className="h-full p-6 flex flex-col"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <motion.h3
              className="text-cyan-400 font-mono text-sm mb-6 text-center"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              STATUS_MATRIX
            </motion.h3>
            
            <div className="grid grid-cols-2 gap-6 flex-1 items-center">
              {progressData.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="flex flex-col items-center"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, type: 'spring', stiffness: 200 }}
                >
                  <div className="relative w-16 h-16 mb-2">
                    {/* Background circle */}
                    <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="rgba(75, 85, 99, 0.3)"
                        strokeWidth="4"
                        fill="none"
                      />
                      <motion.circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke={
                          stat.color === 'cyan' ? '#06b6d4' :
                          stat.color === 'green' ? '#10b981' :
                          stat.color === 'blue' ? '#3b82f6' : '#8b5cf6'
                        }
                        strokeWidth="4"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 28}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 28 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 28 * (1 - stat.value / 100) }}
                        transition={{ delay: 0.7 + index * 0.1, duration: 1.2, ease: 'easeOut' }}
                        style={{
                          filter: `drop-shadow(0 0 8px ${
                            stat.color === 'cyan' ? '#06b6d4' :
                            stat.color === 'green' ? '#10b981' :
                            stat.color === 'blue' ? '#3b82f6' : '#8b5cf6'
                          }40)`,
                        }}
                      />
                    </svg>
                    
                    {/* Percentage text */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.span
                        className={`text-xs font-mono ${
                          stat.color === 'cyan' ? 'text-cyan-400' :
                          stat.color === 'green' ? 'text-green-400' :
                          stat.color === 'blue' ? 'text-blue-400' : 'text-purple-400'
                        }`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 + index * 0.1 }}
                      >
                        {stat.value}%
                      </motion.span>
                    </div>
                  </div>
                  
                  <span className="text-gray-400 font-mono text-xs">{stat.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Collapse button */}
            <motion.button
              className="mt-4 p-2 rounded-lg border border-gray-600/30 bg-white/5 text-gray-400 hover:border-cyan-400/30 hover:text-cyan-400 transition-all duration-300 text-xs font-mono"
              onClick={() => setIsExpanded(false)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              COLLAPSE_VIEW
            </motion.button>
          </motion.div>
        )}

        {/* Pulse effect when progress updates */}
        {progressUpdated && (
          <motion.div
            className="absolute inset-0 rounded-2xl border-2 border-cyan-400/50"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ 
              opacity: [0, 0.5, 0],
              scale: [0.95, 1.05, 1]
            }}
            transition={{ duration: 0.8 }}
            onAnimationComplete={() => setProgressUpdated(false)}
          />
        )}

        {/* Scanning effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(6, 182, 212, 0.1) 50%, transparent 100%)',
            width: '200%',
          }}
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'linear',
            repeatDelay: 3,
          }}
        />
      </div>
    </motion.div>
  );
}