import React from 'react';
import { motion } from 'motion/react';
import { AuthCard } from './auth/AuthCard';
import { Toast } from './auth/Toast';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-8 sm:px-12 sm:py-12 relative">
      {/* Auth Card */}
      <motion.div
        className="w-full max-w-md sm:max-w-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 0.8, 
          ease: [0.17, 0.9, 0.2, 1],
          delay: 0.2 
        }}
      >
        <AuthCard onLogin={onLogin} />
      </motion.div>

      {/* Toast System */}
      <Toast />
    </div>
  );
}