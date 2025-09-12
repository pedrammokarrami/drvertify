import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface AuthButtonProps {
  children: React.ReactNode;
  type?: 'button' | 'submit';
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export function AuthButton({
  children,
  type = 'button',
  isLoading = false,
  disabled = false,
  onClick
}: AuthButtonProps) {
  const isDisabled = disabled || isLoading;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={`w-full h-12 sm:h-14 rounded-xl font-mono text-sm relative overflow-hidden transition-all duration-300 ${
        isDisabled
          ? 'cursor-not-allowed opacity-50'
          : 'hover:scale-[1.02] active:scale-[0.98]'
      }`}
      whileHover={!isDisabled ? { 
        boxShadow: '0 0 30px rgba(0, 240, 255, 0.3)' 
      } : {}}
    >
      {/* Background layers */}
      <div className="absolute inset-0 backdrop-blur-xl bg-gradient-to-r from-cyan-400/20 via-cyan-400/30 to-cyan-400/20 border border-cyan-400/40 rounded-xl" />
      
      {/* Glow effect */}
      <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/20 via-cyan-400/40 to-cyan-400/20 rounded-xl blur-sm" />
      
      {/* Hover glow enhancement */}
      <motion.div
        className="absolute -inset-1 bg-gradient-to-r from-cyan-400/10 via-cyan-400/20 to-cyan-400/10 rounded-xl blur-md opacity-0"
        whileHover={!isDisabled ? { opacity: 1 } : {}}
        transition={{ duration: 0.3 }}
      />

      {/* Scanning line effect */}
      {!isDisabled && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent"
          animate={{ x: ['-100%', '100%'] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}

      {/* Button content */}
      <div className="relative z-10 flex items-center justify-center gap-2 text-cyan-300">
        {isLoading && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <Loader2 className="w-4 h-4" />
          </motion.div>
        )}
        <span className={isLoading ? 'opacity-70' : ''}>
          {isLoading ? 'CONNECTING...' : children}
        </span>
      </div>

      {/* Inner highlight */}
      <div className="absolute top-1 left-1 right-1 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
    </motion.button>
  );
}
