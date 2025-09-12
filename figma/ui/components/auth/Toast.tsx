import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

type ToastVariant = 'success' | 'error' | 'warning' | 'info';

interface ToastMessage {
  id: string;
  variant: ToastVariant;
  title: string;
  message: string;
  duration?: number;
}

const toastConfig = {
  success: {
    icon: CheckCircle,
    colors: {
      border: 'border-emerald-400/60',
      glow: 'from-emerald-400/20 to-emerald-400/5',
      text: 'text-emerald-400',
      bg: 'bg-emerald-400/10'
    }
  },
  error: {
    icon: XCircle,
    colors: {
      border: 'border-red-400/60',
      glow: 'from-red-400/20 to-red-400/5',
      text: 'text-red-400',
      bg: 'bg-red-400/10'
    }
  },
  warning: {
    icon: AlertTriangle,
    colors: {
      border: 'border-yellow-400/60',
      glow: 'from-yellow-400/20 to-yellow-400/5',
      text: 'text-yellow-400',
      bg: 'bg-yellow-400/10'
    }
  },
  info: {
    icon: Info,
    colors: {
      border: 'border-cyan-400/60',
      glow: 'from-cyan-400/20 to-cyan-400/5',
      text: 'text-cyan-400',
      bg: 'bg-cyan-400/10'
    }
  }
};

// Global toast store (simplified for demo)
let toastStore: ToastMessage[] = [];
let listeners: Array<(toasts: ToastMessage[]) => void> = [];

export const showToast = (toast: Omit<ToastMessage, 'id'>) => {
  const newToast: ToastMessage = {
    ...toast,
    id: Date.now().toString(),
    duration: toast.duration ?? 3000
  };
  
  toastStore = [...toastStore, newToast];
  listeners.forEach(listener => listener(toastStore));

  // Auto dismiss
  if (newToast.duration > 0) {
    setTimeout(() => {
      dismissToast(newToast.id);
    }, newToast.duration);
  }
};

export const dismissToast = (id: string) => {
  toastStore = toastStore.filter(toast => toast.id !== id);
  listeners.forEach(listener => listener(toastStore));
};

export function Toast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const listener = (newToasts: ToastMessage[]) => {
      setToasts(newToasts);
    };
    
    listeners.push(listener);
    
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }, []);

  // Demo toast on component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      showToast({
        variant: 'info',
        title: 'System Online',
        message: 'Neural authentication system ready for connection'
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 max-w-sm">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const config = toastConfig[toast.variant];
          const Icon = config.icon;

          return (
            <motion.div
              key={toast.id}
              className={`backdrop-blur-xl bg-white/5 border ${config.colors.border} rounded-2xl p-4 relative overflow-hidden`}
              initial={{ 
                opacity: 0, 
                y: -50, 
                x: 50,
                scale: 0.8 
              }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                x: 0,
                scale: 1 
              }}
              exit={{ 
                opacity: 0, 
                y: -20, 
                x: 50,
                scale: 0.8 
              }}
              transition={{ 
                duration: 0.4, 
                ease: [0.17, 0.9, 0.2, 1] 
              }}
              layout
            >
              {/* Holographic corners */}
              <div className={`absolute top-0 left-0 w-6 h-6 border-l border-t ${config.colors.border} rounded-tl-2xl`} />
              <div className={`absolute top-0 right-0 w-6 h-6 border-r border-t ${config.colors.border} rounded-tr-2xl`} />
              <div className={`absolute bottom-0 left-0 w-6 h-6 border-l border-b ${config.colors.border} rounded-bl-2xl`} />
              <div className={`absolute bottom-0 right-0 w-6 h-6 border-r border-b ${config.colors.border} rounded-br-2xl`} />

              {/* Glow effect */}
              <div className={`absolute -inset-px bg-gradient-to-r ${config.colors.glow} rounded-2xl blur-sm`} />

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div className={`${config.colors.bg} ${config.colors.border} border rounded-lg p-2 flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${config.colors.text}`} />
                  </div>

                  {/* Text content */}
                  <div className="flex-1 min-w-0">
                    <h4 className={`${config.colors.text} font-mono text-sm mb-1`}>
                      {toast.title}
                    </h4>
                    <p className="text-gray-300 text-xs font-mono leading-relaxed">
                      {toast.message}
                    </p>
                  </div>

                  {/* Close button */}
                  <button
                    onClick={() => dismissToast(toast.id)}
                    className="text-gray-400 hover:text-gray-300 transition-colors flex-shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Progress bar */}
                {toast.duration && toast.duration > 0 && (
                  <motion.div
                    className={`absolute bottom-0 left-0 h-1 ${config.colors.bg} rounded-full`}
                    initial={{ width: '100%' }}
                    animate={{ width: '0%' }}
                    transition={{ duration: toast.duration / 1000, ease: "linear" }}
                  />
                )}

                {/* Scanning line */}
                <motion.div
                  className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-current to-transparent ${config.colors.text} opacity-30`}
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}