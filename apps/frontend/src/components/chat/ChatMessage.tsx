import { motion } from 'framer-motion';

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp: string;
  delay?: number;
}

export function ChatMessage({ message, isUser, timestamp, delay = 0 }: ChatMessageProps) {
  return (
    <motion.div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`max-w-xs lg:max-w-md relative group ${
          isUser ? 'ml-auto' : 'mr-auto'
        }`}
      >
        {/* Message bubble */}
        <motion.div
          className={`relative px-4 py-3 rounded-2xl border backdrop-blur-xl overflow-hidden ${
            isUser
              ? 'bg-cyan-400/10 border-cyan-400/30 text-cyan-100'
              : 'bg-white/5 border-gray-600/30 text-gray-100'
          }`}
          whileHover={{ scale: 1.02 }}
          style={{
            boxShadow: isUser
              ? '0 0 20px rgba(6, 182, 212, 0.2), inset 0 0 20px rgba(6, 182, 212, 0.05)'
              : '0 0 20px rgba(255, 255, 255, 0.1), inset 0 0 20px rgba(255, 255, 255, 0.05)',
          }}
        >
          {/* Holographic overlay */}
          <div
            className={`absolute inset-0 ${
              isUser
                ? 'bg-gradient-to-br from-cyan-400/10 via-transparent to-blue-400/10'
                : 'bg-gradient-to-br from-white/5 via-transparent to-gray-400/5'
            }`}
          />
          
          {/* Message content */}
          <div className="relative z-10">
            <p className="font-mono text-sm leading-relaxed">{message}</p>
            <div className={`text-xs mt-2 opacity-60 ${isUser ? 'text-cyan-300' : 'text-gray-400'}`}>
              {timestamp}
            </div>
          </div>

          {/* Glowing edge effect */}
          <motion.div
            className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
              isUser ? 'bg-cyan-400/5' : 'bg-white/5'
            }`}
            style={{
              boxShadow: isUser
                ? 'inset 0 0 20px rgba(6, 182, 212, 0.3)'
                : 'inset 0 0 20px rgba(255, 255, 255, 0.1)',
            }}
          />
        </motion.div>

        {/* Message indicator */}
        {!isUser && (
          <motion.div
            className="absolute -left-2 top-3 w-2 h-2 bg-green-400 rounded-full"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.3 }}
            style={{
              boxShadow: '0 0 10px rgba(34, 197, 94, 0.5)',
            }}
          />
        )}
      </div>
    </motion.div>
  );
}
