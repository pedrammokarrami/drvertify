import { motion } from 'framer-motion';
import { CosmicBackground } from '@/components/CosmicBackground';

export function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      <CosmicBackground />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-8 sm:px-12 sm:py-12">
        <motion.div
          className="text-center max-w-2xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.17, 0.9, 0.2, 1] }}
        >
          <motion.h1
            className="text-4xl sm:text-6xl lg:text-7xl text-cyan-400 font-mono mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            NEURAL COMMAND CENTER
          </motion.h1>
          
          <motion.p
            className="text-gray-300 font-mono text-lg sm:text-xl mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Welcome to the advanced neural interface. Your connection has been established successfully.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <motion.button
              className="px-8 py-4 bg-cyan-400/20 border border-cyan-400/40 rounded-xl text-cyan-400 font-mono hover:bg-cyan-400/30 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ACCESS CHAT INTERFACE
            </motion.button>
            
            <motion.button
              className="px-8 py-4 bg-purple-400/20 border border-purple-400/40 rounded-xl text-purple-400 font-mono hover:bg-purple-400/30 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              VIEW PROFILE
            </motion.button>
          </motion.div>

          {/* Status indicators */}
          <motion.div
            className="mt-12 flex justify-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <div className="text-center">
              <motion.div
                className="w-3 h-3 bg-green-400 rounded-full mx-auto mb-2"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <p className="text-green-400 font-mono text-sm">NEURAL LINK</p>
            </div>
            
            <div className="text-center">
              <motion.div
                className="w-3 h-3 bg-blue-400 rounded-full mx-auto mb-2"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
              <p className="text-blue-400 font-mono text-sm">QUANTUM SYNC</p>
            </div>
            
            <div className="text-center">
              <motion.div
                className="w-3 h-3 bg-purple-400 rounded-full mx-auto mb-2"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
              <p className="text-purple-400 font-mono text-sm">SECURE CHANNEL</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
