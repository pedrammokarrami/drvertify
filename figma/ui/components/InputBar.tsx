import { motion } from 'motion/react';
import { Send, Mic, Paperclip } from 'lucide-react';
import { useState } from 'react';

export function InputBar() {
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
      className="absolute bottom-6 left-6 right-80 z-20"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-2xl p-4 relative overflow-hidden">
        {/* Holographic overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-transparent to-blue-400/10 rounded-2xl" />
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            boxShadow: 'inset 0 0 40px rgba(6, 182, 212, 0.1), 0 0 40px rgba(6, 182, 212, 0.2)',
          }}
        />

        <div className="relative z-10 flex items-center gap-3">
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
              className="w-full bg-transparent border border-gray-600/30 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-cyan-400/50 focus:outline-none transition-all duration-300 font-mono text-sm"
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
          className="absolute -top-8 left-4 text-xs text-cyan-400 font-mono opacity-0"
          animate={{
            opacity: message ? 1 : 0,
            y: message ? 0 : 10,
          }}
          transition={{ duration: 0.3 }}
        >
          Neural link active...
        </motion.div>
      </div>
    </motion.div>
  );
}