import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, X, Shield, Zap } from 'lucide-react';

interface ClearDataDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ClearDataDialog({ isOpen, onClose }: ClearDataDialogProps) {
  const [confirmText, setConfirmText] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);
  const requiredText = 'DELETE ALL DATA';

  const handleConfirm = () => {
    if (confirmText === requiredText) {
      setIsConfirming(true);
      // Simulate data clearing process
      setTimeout(() => {
        console.log('Data cleared successfully');
        setIsConfirming(false);
        setConfirmText('');
        onClose();
      }, 3000);
    }
  };

  const handleClose = () => {
    if (!isConfirming) {
      setConfirmText('');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
      >
        <motion.div
          className="w-full max-w-lg backdrop-blur-xl bg-red-900/10 border-2 border-red-400/30 rounded-3xl relative overflow-hidden"
          initial={{ scale: 0.5, opacity: 0, rotateX: -90 }}
          animate={{ scale: 1, opacity: 1, rotateX: 0 }}
          exit={{ scale: 0.5, opacity: 0, rotateX: 90 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Holographic warning corners */}
          <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-red-400/60 rounded-tl-3xl" />
          <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-red-400/60 rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-red-400/60 rounded-bl-3xl" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-red-400/60 rounded-br-3xl" />

          {/* Danger glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 via-orange-500/10 to-red-500/20 rounded-3xl blur-xl" />
          
          {/* Warning scanlines */}
          <div className="absolute inset-0 opacity-20">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-0 right-0 h-px bg-red-400/30"
                style={{ top: `${12.5 * (i + 1)}%` }}
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </div>

          {/* Floating warning particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-red-400/50 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [-5, -15, -5],
                  x: [0, Math.random() * 10 - 5, 0],
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 2 + Math.random() * 1,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          <div className="p-8 relative z-10">
            {/* Close button */}
            {!isConfirming && (
              <motion.button
                className="absolute top-4 right-4 w-8 h-8 rounded-full backdrop-blur-xl bg-white/5 border border-red-400/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                onClick={handleClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-4 h-4 text-red-400" />
              </motion.button>
            )}

            {!isConfirming ? (
              <>
                {/* Warning Icon */}
                <motion.div
                  className="flex justify-center mb-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <div className="relative">
                    <motion.div
                      className="w-20 h-20 rounded-full bg-red-400/20 border-2 border-red-400/40 flex items-center justify-center"
                      animate={{ 
                        boxShadow: [
                          '0 0 0 0 rgba(239, 68, 68, 0.4)',
                          '0 0 0 20px rgba(239, 68, 68, 0)',
                          '0 0 0 0 rgba(239, 68, 68, 0)'
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <AlertTriangle className="w-10 h-10 text-red-400" />
                    </motion.div>

                    {/* Rotating warning ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-red-400/20"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                </motion.div>

                {/* Warning Text */}
                <motion.div
                  className="text-center mb-8"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <h2 className="text-2xl text-red-400 font-mono mb-2">⚠️ CRITICAL WARNING ⚠️</h2>
                  <p className="text-red-300 font-mono text-sm mb-4">
                    NEURAL DATABASE WIPE INITIATED
                  </p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    This action will permanently delete all stored data including:
                  </p>
                </motion.div>

                {/* Data list */}
                <motion.div
                  className="mb-8 space-y-2"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  {[
                    'All Q&A entries and responses',
                    'User preferences and settings',
                    'Chat history and conversations',
                    'Analytics and progress data'
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3 p-2 rounded-lg bg-red-400/5 border border-red-400/10"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                    >
                      <Zap className="w-4 h-4 text-red-400" />
                      <span className="text-gray-300 text-sm font-mono">{item}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Confirmation input */}
                <motion.div
                  className="mb-6"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                >
                  <p className="text-gray-300 text-sm mb-3 font-mono">
                    Type <span className="text-red-400 font-bold">"{requiredText}"</span> to confirm:
                  </p>
                  <input
                    type="text"
                    value={confirmText}
                    onChange={(e) => setConfirmText(e.target.value)}
                    className="w-full h-12 px-4 bg-red-900/20 border-2 border-red-400/30 rounded-xl text-red-300 placeholder-red-400/50 font-mono focus:border-red-400/50 focus:outline-none transition-colors"
                    placeholder="Type the confirmation text..."
                  />
                </motion.div>

                {/* Action buttons */}
                <motion.div
                  className="flex gap-4"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                >
                  <motion.button
                    className="flex-1 h-12 bg-gray-600/20 border border-gray-400/30 rounded-xl text-gray-300 font-mono hover:bg-gray-600/30 transition-all duration-300"
                    onClick={handleClose}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    className={`flex-1 h-12 rounded-xl font-mono transition-all duration-300 ${
                      confirmText === requiredText
                        ? 'bg-gradient-to-r from-red-500/30 to-orange-500/30 border-2 border-red-400/50 text-red-300 hover:from-red-500/40 hover:to-orange-500/40'
                        : 'bg-red-900/10 border border-red-400/20 text-red-400/50 cursor-not-allowed'
                    }`}
                    onClick={handleConfirm}
                    disabled={confirmText !== requiredText}
                    whileHover={confirmText === requiredText ? { scale: 1.02 } : {}}
                    whileTap={confirmText === requiredText ? { scale: 0.98 } : {}}
                  >
                    EXECUTE WIPE
                  </motion.button>
                </motion.div>
              </>
            ) : (
              /* Processing state */
              <motion.div
                className="text-center py-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  className="w-16 h-16 rounded-full bg-red-400/20 border-2 border-red-400/40 flex items-center justify-center mx-auto mb-6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Shield className="w-8 h-8 text-red-400" />
                </motion.div>
                
                <h3 className="text-red-400 font-mono text-xl mb-2">PROCESSING...</h3>
                <p className="text-gray-300 font-mono text-sm mb-4">
                  Neural database wipe in progress
                </p>
                
                {/* Progress bar */}
                <div className="w-full h-2 bg-red-900/20 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-red-500 to-orange-500"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3, ease: "easeInOut" }}
                  />
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}