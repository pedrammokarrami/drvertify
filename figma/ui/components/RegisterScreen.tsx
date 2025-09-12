import React from 'react';
import { motion } from 'motion/react';
import { RegisterCard } from './auth/RegisterCard';
import { Toast } from './auth/Toast';

interface RegisterScreenProps {
  onRegister: () => void;
  onBackToLogin: () => void;
}

export function RegisterScreen({ onRegister, onBackToLogin }: RegisterScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-8 sm:px-12 sm:py-12 relative">
      {/* Register Card */}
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
        <RegisterCard onRegister={onRegister} onBackToLogin={onBackToLogin} />
      </motion.div>

      {/* Toast System */}
      <Toast />
    </div>
  );
}