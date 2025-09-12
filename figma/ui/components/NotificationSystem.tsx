import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, AlertTriangle, Info, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'info',
    title: 'SYSTEM_INIT',
    message: 'Neural interface successfully established',
    duration: 5000,
  },
  {
    id: '2',
    type: 'success',
    title: 'MISSION_COMPLETE',
    message: 'Data synchronization complete',
    duration: 4000,
  },
];

export function NotificationSystem() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    // Simulate notifications appearing after initial load
    const timer1 = setTimeout(() => {
      setNotifications([mockNotifications[0]]);
    }, 2000);

    const timer2 = setTimeout(() => {
      setNotifications(prev => [...prev, mockNotifications[1]]);
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getNotificationStyles = (type: string) => {
    switch (type) {
      case 'success':
        return {
          border: 'rgba(34, 197, 94, 0.5)',
          bg: 'rgba(34, 197, 94, 0.1)',
          glow: 'rgba(34, 197, 94, 0.3)',
          icon: CheckCircle,
          color: 'text-green-400',
        };
      case 'error':
        return {
          border: 'rgba(239, 68, 68, 0.5)',
          bg: 'rgba(239, 68, 68, 0.1)',
          glow: 'rgba(239, 68, 68, 0.3)',
          icon: XCircle,
          color: 'text-red-400',
        };
      case 'warning':
        return {
          border: 'rgba(245, 158, 11, 0.5)',
          bg: 'rgba(245, 158, 11, 0.1)',
          glow: 'rgba(245, 158, 11, 0.3)',
          icon: AlertTriangle,
          color: 'text-yellow-400',
        };
      default:
        return {
          border: 'rgba(6, 182, 212, 0.5)',
          bg: 'rgba(6, 182, 212, 0.1)',
          glow: 'rgba(6, 182, 212, 0.3)',
          icon: Info,
          color: 'text-cyan-400',
        };
    }
  };

  return (
    <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 space-y-3">
      <AnimatePresence>
        {notifications.map((notification) => {
          const styles = getNotificationStyles(notification.type);
          const IconComponent = styles.icon;

          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: -50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.9, x: 300 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative backdrop-blur-xl rounded-lg p-4 min-w-80 max-w-md overflow-hidden"
              style={{
                background: styles.bg,
                border: `1px solid ${styles.border}`,
                boxShadow: `0 0 30px ${styles.glow}, inset 0 0 30px rgba(255, 255, 255, 0.05)`,
              }}
            >
              {/* Holographic overlay */}
              <div 
                className="absolute inset-0 rounded-lg opacity-50"
                style={{
                  background: `linear-gradient(135deg, ${styles.bg}, transparent, ${styles.bg})`,
                }}
              />

              {/* Animated border scan */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                style={{
                  background: `linear-gradient(90deg, transparent, ${styles.glow}, transparent)`,
                  width: '200%',
                }}
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              <div className="relative z-10 flex items-start gap-3">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                >
                  <IconComponent className={`w-6 h-6 ${styles.color} flex-shrink-0`} />
                </motion.div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <motion.h4
                    className={`font-mono text-sm ${styles.color} mb-1`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {notification.title}
                  </motion.h4>
                  <motion.p
                    className="text-gray-300 text-sm font-mono leading-relaxed"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {notification.message}
                  </motion.p>
                </div>

                {/* Close button */}
                <motion.button
                  className={`${styles.color} hover:opacity-70 transition-opacity p-1`}
                  onClick={() => removeNotification(notification.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Auto-dismiss timer */}
              {notification.duration && (
                <motion.div
                  className={`absolute bottom-0 left-0 h-0.5`}
                  style={{ backgroundColor: styles.border }}
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: notification.duration / 1000, ease: 'linear' }}
                  onAnimationComplete={() => removeNotification(notification.id)}
                />
              )}

              {/* Corner accents */}
              <div className={`absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 rounded-tl-lg`} style={{ borderColor: styles.border }} />
              <div className={`absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 rounded-tr-lg`} style={{ borderColor: styles.border }} />
              <div className={`absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 rounded-bl-lg`} style={{ borderColor: styles.border }} />
              <div className={`absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 rounded-br-lg`} style={{ borderColor: styles.border }} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}