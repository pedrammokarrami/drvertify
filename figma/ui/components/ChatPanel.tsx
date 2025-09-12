import { motion } from 'motion/react';
import { ChatMessage } from './ChatMessage';
import { ScrollArea } from './ui/scroll-area';
import { Send, Mic, Paperclip } from 'lucide-react';
import { useState } from 'react';

const mockMessages = [
  {
    id: 1,
    message: "Welcome to NEXUS_CHAT. Your neural interface is now active.",
    isUser: false,
    timestamp: "09:30:15",
  },
  {
    id: 2,
    message: "System status check complete. All modules operational.",
    isUser: true,
    timestamp: "09:30:45",
  },
  {
    id: 3,
    message: "New mission data available. Would you like to sync with the quantum database?",
    isUser: false,
    timestamp: "09:31:20",
  },
  {
    id: 4,
    message: "Affirmative. Initiating sync protocol now.",
    isUser: true,
    timestamp: "09:31:35",
  },
  {
    id: 5,
    message: "Sync complete. 47 new missions loaded. High priority alert: Anomaly detected in Sector 7.",
    isUser: false,
    timestamp: "09:32:10",
  },
];

export function ChatPanel() {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleSend = () => {
    if (message.trim()) {
      // Handle sending message
      console.log('Sending:', message);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <motion.div
      className="h-full backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-2xl relative overflow-hidden flex flex-col"
      initial={{ y: 400, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Holographic border effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-blue-400/10 rounded-2xl" />
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          boxShadow: 'inset 0 0 60px rgba(6, 182, 212, 0.1), 0 0 60px rgba(6, 182, 212, 0.2)',
        }}
      />

      {/* Neon edges */}
      <div className="absolute top-0 left-0 w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent" />
      <div className="absolute top-0 right-0 w-16 h-0.5 bg-gradient-to-l from-cyan-400 to-transparent" />
      <div className="absolute bottom-0 left-0 w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent" />
      <div className="absolute bottom-0 right-0 w-16 h-0.5 bg-gradient-to-l from-cyan-400 to-transparent" />
      
      <div className="absolute top-0 left-0 w-0.5 h-16 bg-gradient-to-b from-cyan-400 to-transparent" />
      <div className="absolute top-0 right-0 w-0.5 h-16 bg-gradient-to-b from-cyan-400 to-transparent" />
      <div className="absolute bottom-0 left-0 w-0.5 h-16 bg-gradient-to-t from-cyan-400 to-transparent" />
      <div className="absolute bottom-0 right-0 w-0.5 h-16 bg-gradient-to-t from-cyan-400 to-transparent" />

      {/* Chat header */}
      <motion.div
        className="relative z-10 p-4 sm:p-6 border-b border-cyan-400/20 flex-shrink-0"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-cyan-400 font-mono text-sm sm:text-base">MAIN_CHAT_INTERFACE</h2>
            <p className="text-gray-400 text-xs sm:text-sm font-mono">Neural link established</p>
          </div>
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 bg-green-400 rounded-full"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ boxShadow: '0 0 8px rgba(34, 197, 94, 0.5)' }}
            />
            <span className="text-green-400 text-xs font-mono">ACTIVE</span>
          </div>
        </div>
      </motion.div>

      {/* Chat messages */}
      <div className="relative z-10 flex-1 p-4 sm:p-6 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="pr-4 pb-4">
            {mockMessages.map((msg, index) => (
              <ChatMessage
                key={msg.id}
                message={msg.message}
                isUser={msg.isUser}
                timestamp={msg.timestamp}
                delay={1.8 + index * 0.2}
              />
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Input Bar */}
      <motion.div
        className="relative z-10 p-4 sm:p-6 border-t border-cyan-400/20 flex-shrink-0"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Attachment button */}
          <motion.button
            className="p-2 rounded-lg border border-gray-600/30 bg-white/5 text-gray-400 hover:border-cyan-400/30 hover:text-cyan-400 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Paperclip className="w-5 h-5" />
          </motion.button>

          {/* Input field */}
          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="w-full bg-transparent border border-gray-600/30 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-gray-100 placeholder-gray-500 focus:border-cyan-400/50 focus:outline-none transition-all duration-300 font-mono text-xs sm:text-sm"
              style={{
                boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.05)',
              }}
            />
            
            {/* Input glow effect */}
            <motion.div
              className="absolute inset-0 rounded-lg opacity-0 pointer-events-none"
              animate={{
                opacity: message ? 0.5 : 0,
              }}
              style={{
                boxShadow: 'inset 0 0 20px rgba(6, 182, 212, 0.2)',
              }}
            />
          </div>

          {/* Voice input button */}
          <motion.button
            className={`p-2 rounded-lg border transition-all duration-300 ${
              isRecording
                ? 'border-red-400/50 bg-red-400/10 text-red-400'
                : 'border-gray-600/30 bg-white/5 text-gray-400 hover:border-cyan-400/30 hover:text-cyan-400'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsRecording(!isRecording)}
          >
            <Mic className="w-5 h-5" />
            {isRecording && (
              <motion.div
                className="absolute inset-0 rounded-lg bg-red-400/20"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
          </motion.button>

          {/* Send button */}
          <motion.button
            className="relative p-2 rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/20 transition-all duration-300 group overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            disabled={!message.trim()}
            style={{
              boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)',
            }}
          >
            <Send className="w-5 h-5 relative z-10" />
            
            {/* Glowing effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              animate={{
                background: [
                  'linear-gradient(45deg, rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2))',
                  'linear-gradient(45deg, rgba(59, 130, 246, 0.2), rgba(6, 182, 212, 0.2))',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.button>
        </div>

        {/* Typing indicator */}
        <motion.div
          className="absolute -top-8 left-6 text-xs text-cyan-400 font-mono opacity-0"
          animate={{
            opacity: message ? 1 : 0,
            y: message ? 0 : 10,
          }}
          transition={{ duration: 0.3 }}
        >
          Neural link active...
        </motion.div>
      </motion.div>

      {/* Scanning lines effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(6, 182, 212, 0.1) 50%, transparent 100%)',
          width: '200%',
        }}
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
          repeatDelay: 2,
        }}
      />
    </motion.div>
  );
}