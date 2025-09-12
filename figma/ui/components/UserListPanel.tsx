import { motion } from 'motion/react';
import { ScrollArea } from './ui/scroll-area';
import { Bot, User, Circle } from 'lucide-react';

const users = [
  { id: 1, name: 'NEXUS_AI', type: 'bot', status: 'online', avatar: Bot },
  { id: 2, name: 'Agent_Alpha', type: 'bot', status: 'online', avatar: Bot },
  { id: 3, name: 'Commander_7', type: 'user', status: 'online', avatar: User },
  { id: 4, name: 'Data_Sync', type: 'bot', status: 'busy', avatar: Bot },
  { id: 5, name: 'Pilot_Nova', type: 'user', status: 'away', avatar: User },
  { id: 6, name: 'System_Core', type: 'bot', status: 'offline', avatar: Bot },
  { id: 7, name: 'Scout_Delta', type: 'user', status: 'online', avatar: User },
  { id: 8, name: 'AI_Oracle', type: 'bot', status: 'online', avatar: Bot },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'online': return 'bg-green-400 shadow-green-400/50';
    case 'busy': return 'bg-red-400 shadow-red-400/50';
    case 'away': return 'bg-yellow-400 shadow-yellow-400/50';
    default: return 'bg-gray-500 shadow-gray-500/50';
  }
};

export function UserListPanel() {
  return (
    <motion.div
      className="h-full backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-2xl relative overflow-hidden"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Holographic overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-blue-400/10 rounded-2xl" />
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          boxShadow: 'inset 0 0 40px rgba(6, 182, 212, 0.1), 0 0 40px rgba(6, 182, 212, 0.2)',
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

      {/* Header */}
      <motion.div
        className="relative z-10 p-6 border-b border-cyan-400/20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-cyan-400 font-mono">USER / BOT SELECTOR</h2>
        <p className="text-gray-400 text-sm font-mono mt-1">{users.filter(u => u.status === 'online').length} active neural links</p>
      </motion.div>

      {/* User list */}
      <div className="relative z-10 flex-1 p-6">
        <ScrollArea className="h-full">
          <div className="space-y-3 pr-4">
            {users.map((user, index) => (
              <motion.button
                key={user.id}
                className="w-full flex items-center gap-4 p-4 rounded-lg border border-gray-600/30 bg-white/5 hover:border-cyan-400/30 hover:bg-cyan-400/5 transition-all duration-300 group"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-12 h-12 rounded-full border border-cyan-400/30 bg-white/5 flex items-center justify-center">
                    <user.avatar className="w-6 h-6 text-cyan-400" />
                  </div>
                  
                  {/* Status indicator */}
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-gray-800 ${getStatusColor(user.status)}`} 
                       style={{ boxShadow: `0 0 8px ${getStatusColor(user.status).includes('green') ? 'rgba(34, 197, 94, 0.5)' : 
                                                     getStatusColor(user.status).includes('red') ? 'rgba(239, 68, 68, 0.5)' :
                                                     getStatusColor(user.status).includes('yellow') ? 'rgba(245, 158, 11, 0.5)' : 'rgba(107, 114, 128, 0.5)'}` }} />
                </div>

                {/* User info */}
                <div className="flex-1 text-left">
                  <div className="text-gray-100 font-mono text-sm group-hover:text-cyan-300 transition-colors">
                    {user.name}
                  </div>
                  <div className="text-xs text-gray-400 font-mono capitalize mt-1">
                    {user.type} • {user.status}
                  </div>
                </div>

                {/* Connection indicator */}
                <div className="flex-shrink-0">
                  <Circle className="w-2 h-2 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Scanning effect */}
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
          duration: 4,
          repeat: Infinity,
          ease: 'linear',
          repeatDelay: 3,
        }}
      />
    </motion.div>
  );
}