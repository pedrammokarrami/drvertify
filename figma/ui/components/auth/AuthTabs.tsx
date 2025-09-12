import React from 'react';
import { motion } from 'motion/react';

type AuthMode = 'login' | 'register';

interface AuthTabsProps {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
}

export function AuthTabs({ mode, onModeChange }: AuthTabsProps) {
  return (
    <div className="relative backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-2xl p-1">
      {/* Background slider */}
      <motion.div
        className="absolute top-1 bottom-1 bg-gradient-to-r from-cyan-400/20 to-cyan-400/30 border border-cyan-400/40 rounded-xl"
        initial={false}
        animate={{
          left: mode === 'login' ? '4px' : '50%',
          right: mode === 'login' ? '50%' : '4px',
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30
        }}
      />

      {/* Tab buttons */}
      <div className="relative flex">
        <button
          type="button"
          className={`flex-1 py-3 px-4 text-sm font-mono transition-colors duration-200 rounded-xl ${
            mode === 'login'
              ? 'text-cyan-300'
              : 'text-gray-400 hover:text-gray-300'
          }`}
          onClick={() => onModeChange('login')}
        >
          LOGIN
        </button>
        <button
          type="button"
          className={`flex-1 py-3 px-4 text-sm font-mono transition-colors duration-200 rounded-xl ${
            mode === 'register'
              ? 'text-cyan-300'
              : 'text-gray-400 hover:text-gray-300'
          }`}
          onClick={() => onModeChange('register')}
        >
          REGISTER
        </button>
      </div>

      {/* Glow effect */}
      <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/10 via-transparent to-cyan-400/10 rounded-2xl blur-sm" />
    </div>
  );
}