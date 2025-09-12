import React from 'react';
import { motion } from 'motion/react';

interface HudButtonProps {
  icon: string;
  label: string;
  delay: number;
  onClick?: () => void;
}

function HudButton({ icon, label, delay, onClick }: HudButtonProps) {
  return (
    <motion.button
      className="relative w-18 h-18 rounded-full backdrop-blur-xl bg-white/5 border border-cyan-400/20 overflow-hidden group shadow-2xl shadow-cyan-400/10"
      style={{
        filter: 'drop-shadow(0 8px 32px rgba(6, 182, 212, 0.15))',
      }}
      initial={{ 
        y: -60, 
        opacity: 0, 
        scale: 0.6 
      }}
      animate={{ 
        y: 0, 
        opacity: 1, 
        scale: 1 
      }}
      transition={{ 
        duration: 0.8, 
        delay: delay,
        ease: [0.22, 1, 0.36, 1] 
      }}
      whileHover={{ 
        scale: 1.05,
        y: -2,
        filter: 'drop-shadow(0 12px 48px rgba(6, 182, 212, 0.25))',
      }}
      whileTap={{ 
        scale: 0.95 
      }}
      onClick={onClick}
    >
      {/* Holographic corner accents */}
      <div className="absolute top-1 left-1 w-3 h-3 border-l border-t border-cyan-400/40 rounded-tl-lg" />
      <div className="absolute top-1 right-1 w-3 h-3 border-r border-t border-cyan-400/40 rounded-tr-lg" />
      <div className="absolute bottom-1 left-1 w-3 h-3 border-l border-b border-cyan-400/40 rounded-bl-lg" />
      <div className="absolute bottom-1 right-1 w-3 h-3 border-r border-b border-cyan-400/40 rounded-br-lg" />

      {/* Base glow */}
      <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/15 via-blue-400/10 to-purple-400/15 rounded-full blur-sm" />
      
      {/* Enhanced cosmic glow ring */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/5 via-transparent to-purple-400/5 rounded-full blur-lg" />
      
      {/* Hover glow expansion */}
      <motion.div
        className="absolute -inset-2 bg-gradient-to-r from-cyan-400/25 via-blue-400/15 to-purple-400/25 rounded-full blur-xl opacity-0 group-hover:opacity-100"
        initial={{ scale: 0.8 }}
        whileHover={{ scale: 1.3 }}
        transition={{ duration: 0.4 }}
      />

      {/* Pulse effect on hover */}
      <motion.div
        className="absolute inset-0 bg-cyan-400/10 rounded-full opacity-0 group-hover:opacity-100"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ 
          duration: 2, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />

      {/* Inner glow ring */}
      <div className="absolute inset-2 rounded-full border border-cyan-400/15 group-hover:border-cyan-400/30 transition-colors duration-300" />

      {/* Icon container */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <motion.span 
          className="text-2xl filter drop-shadow-lg group-hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.2 }}
        >
          {icon}
        </motion.span>
      </div>

      {/* Scanning line effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent h-1 opacity-0 group-hover:opacity-100"
        animate={{ y: [0, 72, 0] }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity, 
          ease: "easeInOut",
          repeatDelay: 2 
        }}
      />

      {/* Label tooltip */}
      <motion.div
        className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 text-cyan-400 text-xs font-mono rounded border border-cyan-400/30 opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap"
        initial={{ y: -10, opacity: 0 }}
        whileHover={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {label}
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-b-2 border-transparent border-b-cyan-400/30" />
      </motion.div>
    </motion.button>
  );
}

interface FloatingHudButtonsProps {
  onProfileClick?: () => void;
  onWalletClick?: () => void;
}

export function FloatingHudButtons({ onProfileClick, onWalletClick }: FloatingHudButtonsProps) {
  const handleProfileClick = () => {
    console.log('Profile clicked');
    onProfileClick?.();
  };

  const handleWalletClick = () => {
    console.log('Wallet clicked');
    onWalletClick?.();
  };

  return (
    <div className="flex gap-6 justify-center z-40">
      <HudButton
        icon="🧑‍🚀"
        label="PROFILE"
        delay={1.8}
        onClick={handleProfileClick}
      />
      <HudButton
        icon="💼"
        label="WALLET"
        delay={2.0}
        onClick={handleWalletClick}
      />
    </div>
  );
}