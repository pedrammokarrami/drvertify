import { motion } from 'motion/react';
import { User, Briefcase, Diamond } from 'lucide-react';

export function TopBar() {
  return (
    <motion.div
      className="flex items-center justify-center gap-4 py-4"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center gap-4">
          {/* Profile Button */}
          <motion.button
            className="relative w-12 h-12 rounded-full border border-cyan-400/30 backdrop-blur-xl bg-white/5 flex items-center justify-center group hover:border-cyan-400/60 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              boxShadow: '0 0 20px rgba(6, 182, 212, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.05)',
            }}
          >
            <User className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>

          {/* Wallet Button */}
          <motion.button
            className="relative w-12 h-12 rounded-full border border-cyan-400/30 backdrop-blur-xl bg-white/5 flex items-center justify-center group hover:border-cyan-400/60 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              boxShadow: '0 0 20px rgba(6, 182, 212, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.05)',
            }}
          >
            <Briefcase className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>

          {/* Earnings Button (Locked) */}
          <motion.button
            className="relative w-12 h-12 rounded-full border border-gray-600/30 backdrop-blur-xl bg-white/5 flex items-center justify-center group cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            style={{
              boxShadow: '0 0 20px rgba(75, 85, 99, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.05)',
            }}
          >
            <Diamond className="w-5 h-5 text-gray-500" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-red-400 shadow-lg shadow-red-500/50" />
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gray-600/10 to-gray-500/10" />
          </motion.button>
        </div>
    </motion.div>
  );
}