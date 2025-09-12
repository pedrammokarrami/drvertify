import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Edit3, Store, Trash2, LogOut, User, Search } from 'lucide-react';
import { EditAnswersModal } from './EditAnswersModal';
import { CreateStoreModal } from './CreateStoreModal';
import { ClearDataDialog } from './ClearDataDialog';

interface ProfilePageProps {
  onBackToChat: () => void;
  onLogout?: () => void;
}

interface ProfileButton {
  id: string;
  label: string;
  icon: React.ElementType;
  onClick: () => void;
  variant: 'primary' | 'secondary' | 'danger';
  description: string;
}

export function ProfilePage({ onBackToChat, onLogout }: ProfilePageProps) {
  const [editAnswersOpen, setEditAnswersOpen] = useState(false);
  const [createStoreOpen, setCreateStoreOpen] = useState(false);
  const [clearDataOpen, setClearDataOpen] = useState(false);

  const handleLogout = () => {
    // Add logout logic here
    console.log('Logging out...');
    onLogout?.();
  };

  const profileButtons: ProfileButton[] = [
    {
      id: 'edit-answers',
      label: 'Edit Answers',
      icon: Edit3,
      onClick: () => setEditAnswersOpen(true),
      variant: 'primary',
      description: 'Manage your saved Q&A responses'
    },
    {
      id: 'create-store',
      label: 'Create Store',
      icon: Store,
      onClick: () => setCreateStoreOpen(true),
      variant: 'primary',
      description: 'Build your virtual storefront'
    },
    {
      id: 'clear-data',
      label: 'Clear Data',
      icon: Trash2,
      onClick: () => setClearDataOpen(true),
      variant: 'secondary',
      description: 'Reset all saved information'
    },
    {
      id: 'logout',
      label: 'Logout',
      icon: LogOut,
      onClick: handleLogout,
      variant: 'danger',
      description: 'Sign out of your account'
    }
  ];

  return (
    <>
      {/* Main Profile Interface */}
      <motion.div
        className="min-h-screen flex flex-col justify-center items-center px-6 py-8 sm:px-8 sm:py-12 lg:px-12"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Back Button */}
        <motion.button
          className="absolute top-6 left-6 sm:top-8 sm:left-8 w-10 h-10 sm:w-12 sm:h-12 rounded-full backdrop-blur-xl bg-white/5 border border-cyan-400/20 flex items-center justify-center group hover:bg-white/10 transition-all duration-300"
          onClick={onBackToChat}
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-full blur-sm" />
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 relative z-10" />
        </motion.button>

        {/* Main Profile Card */}
        <motion.div
          className="w-full max-w-md sm:max-w-lg backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative overflow-hidden"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Holographic corner accents */}
          <div className="absolute top-0 left-0 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-t-2 border-cyan-400/40 rounded-tl-2xl sm:rounded-tl-3xl" />
          <div className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-t-2 border-cyan-400/40 rounded-tr-2xl sm:rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-b-2 border-cyan-400/40 rounded-bl-2xl sm:rounded-bl-3xl" />
          <div className="absolute bottom-0 right-0 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-b-2 border-cyan-400/40 rounded-br-2xl sm:rounded-br-3xl" />

          {/* Ambient glow */}
          <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/10 via-transparent to-purple-400/10 rounded-2xl sm:rounded-3xl blur-lg" />
          
          {/* Profile Avatar Section */}
          <motion.div
            className="flex flex-col items-center mb-8 sm:mb-12"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="relative mb-4 sm:mb-6">
              {/* Avatar container with multiple glow layers - responsive sizing */}
              <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full backdrop-blur-xl bg-gradient-to-br from-cyan-400/20 to-purple-400/20 border-2 border-cyan-400/30 flex items-center justify-center relative overflow-hidden">
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-full blur-xl" />
                <User className="w-12 h-12 sm:w-16 sm:h-16 lg:w-18 lg:h-18 text-cyan-400 relative z-10" />
                
                {/* Rotating glow ring */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `conic-gradient(from 0deg, transparent 0deg, rgba(6, 182, 212, 0.4) 30deg, transparent 60deg)`
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </div>

            {/* Profile Info - responsive text sizing */}
            <div className="text-center px-4">
              <h1 className="text-xl sm:text-2xl lg:text-3xl text-cyan-400 font-mono mb-1 sm:mb-2">NEURAL COMMANDER</h1>
              <p className="text-gray-400 font-mono text-xs sm:text-sm">Level 42 • Status: Active</p>
            </div>
          </motion.div>

          {/* Action Buttons Grid - Auto Layout with Fill Container */}
          <div className="w-full space-y-3 sm:space-y-4">
            {profileButtons.map((button, index) => (
              <motion.button
                key={button.id}
                className={`w-full h-16 sm:h-20 px-4 sm:px-6 rounded-xl sm:rounded-2xl backdrop-blur-xl border relative overflow-hidden group transition-all duration-300 ${
                  button.variant === 'danger'
                    ? 'bg-red-500/5 border-red-400/20 hover:bg-red-500/10 hover:border-red-400/40'
                    : button.variant === 'secondary'
                    ? 'bg-yellow-500/5 border-yellow-400/20 hover:bg-yellow-500/10 hover:border-yellow-400/40'
                    : 'bg-white/5 border-cyan-400/20 hover:bg-white/10 hover:border-cyan-400/40'
                }`}
                onClick={button.onClick}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Button glow */}
                <div className={`absolute -inset-px rounded-xl sm:rounded-2xl blur-sm ${
                  button.variant === 'danger'
                    ? 'bg-gradient-to-r from-red-400/20 to-red-600/20'
                    : button.variant === 'secondary'
                    ? 'bg-gradient-to-r from-yellow-400/20 to-orange-400/20'
                    : 'bg-gradient-to-r from-cyan-400/20 to-purple-400/20'
                }`} />
                
                {/* Scanning line effect */}
                <motion.div
                  className={`absolute inset-0 h-1 opacity-0 group-hover:opacity-100 ${
                    button.variant === 'danger'
                      ? 'bg-gradient-to-r from-transparent via-red-400/40 to-transparent'
                      : button.variant === 'secondary'
                      ? 'bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent'
                      : 'bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent'
                  }`}
                  animate={{ y: [0, 64, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Button Content - Responsive Layout */}
                <div className="flex items-center gap-3 sm:gap-4 h-full relative z-10">
                  {/* Icon */}
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 ${
                    button.variant === 'danger'
                      ? 'bg-red-400/20 border border-red-400/30'
                      : button.variant === 'secondary'
                      ? 'bg-yellow-400/20 border border-yellow-400/30'
                      : 'bg-cyan-400/20 border border-cyan-400/30'
                  }`}>
                    <button.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${
                      button.variant === 'danger'
                        ? 'text-red-400'
                        : button.variant === 'secondary'
                        ? 'text-yellow-400'
                        : 'text-cyan-400'
                    }`} />
                  </div>
                  
                  {/* Text Content - Fill Remaining Space */}
                  <div className="flex-1 text-left min-w-0">
                    <h3 className={`font-mono text-sm sm:text-base mb-0.5 sm:mb-1 truncate ${
                      button.variant === 'danger'
                        ? 'text-red-400'
                        : button.variant === 'secondary'
                        ? 'text-yellow-400'
                        : 'text-cyan-400'
                    }`}>
                      {button.label}
                    </h3>
                    <p className="text-gray-400 text-xs sm:text-sm truncate">{button.description}</p>
                  </div>

                  {/* Arrow indicator */}
                  <motion.div
                    className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full flex-shrink-0 ${
                      button.variant === 'danger'
                        ? 'bg-red-400'
                        : button.variant === 'secondary'
                        ? 'bg-yellow-400'
                        : 'bg-cyan-400'
                    }`}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Modals */}
      <EditAnswersModal 
        isOpen={editAnswersOpen} 
        onClose={() => setEditAnswersOpen(false)} 
      />
      <CreateStoreModal 
        isOpen={createStoreOpen} 
        onClose={() => setCreateStoreOpen(false)} 
      />
      <ClearDataDialog 
        isOpen={clearDataOpen} 
        onClose={() => setClearDataOpen(false)} 
      />
    </>
  );
}