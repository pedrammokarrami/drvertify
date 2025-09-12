import { motion } from 'motion/react';
import { ScrollArea } from './ui/scroll-area';
import { Play, User, Users, Star, Zap, Target, Shield, Cpu } from 'lucide-react';
import { useState } from 'react';

interface SuggestionUser {
  id: string;
  name: string;
  avatar: any;
  role: string;
  specialty: string;
  rating: number;
}

const suggestedUsers: SuggestionUser[] = [
  { id: '1', name: 'ARIA-7', avatar: Cpu, role: 'AI Assistant', specialty: 'Data Analysis', rating: 4.9 },
  { id: '2', name: 'NEXUS', avatar: Shield, role: 'Security Bot', specialty: 'Threat Detection', rating: 4.8 },
  { id: '3', name: 'QUANTUM', avatar: Zap, role: 'Research AI', specialty: 'Quantum Computing', rating: 4.7 },
];

const quickTasks = [
  { id: '1', label: 'System Diagnostics', icon: Target },
  { id: '2', label: 'Data Mining', icon: Zap },
  { id: '3', label: 'Security Scan', icon: Shield },
  { id: '4', label: 'Neural Training', icon: Cpu },
];

export function SuggestionsPanel() {
  const [activeView, setActiveView] = useState<'tutorial' | 'users' | 'tasks'>('tutorial');

  const renderContent = () => {
    switch (activeView) {
      case 'tutorial':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-6">
            <motion.div
              className="w-24 h-24 mb-6 rounded-full border-2 border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 flex items-center justify-center relative overflow-hidden"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 1.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Play className="w-12 h-12 text-cyan-400" />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-transparent animate-pulse" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6 }}
            >
              <h3 className="text-lg text-cyan-400 font-mono mb-3">NEURAL INTERFACE TUTORIAL</h3>
              <p className="text-gray-300 text-xs max-w-sm leading-relaxed">
                Initialize your quantum neural link and discover advanced AI collaboration protocols. 
                Learn to harness the power of distributed intelligence networks.
              </p>
              
              <motion.button
                className="mt-4 px-4 py-2 border border-cyan-400/30 bg-cyan-400/10 rounded-lg text-cyan-300 font-mono text-xs hover:bg-cyan-400/20 transition-all duration-300"
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveView('users')}
              >
                BEGIN INTERFACE
              </motion.button>
            </motion.div>
          </div>
        );
        
      case 'users':
        return (
          <div className="p-4">
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
            >
              <h3 className="text-sm text-cyan-400 font-mono mb-1">RECOMMENDED NEURAL LINKS</h3>
              <p className="text-gray-400 text-xs font-mono">High-performance AI entities for collaboration</p>
            </motion.div>
            
            <ScrollArea className="h-56">
              <div className="space-y-4">
                {suggestedUsers.map((user, index) => (
                  <motion.div
                    key={user.id}
                    className="flex items-center gap-3 p-3 border border-gray-600/30 bg-white/5 rounded-lg hover:border-cyan-400/30 hover:bg-cyan-400/5 transition-all duration-300 group cursor-pointer"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full border-2 border-cyan-400/30 bg-white/5 flex items-center justify-center">
                        <user.avatar className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-800 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 className="text-gray-100 font-mono text-sm">{user.name}</h4>
                        <div className="flex items-center gap-1">
                          <Star className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400" />
                          <span className="text-xs text-yellow-400">{user.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 font-mono">{user.role}</p>
                      <p className="text-xs text-cyan-300">{user.specialty}</p>
                    </div>
                    
                    <motion.button
                      className="px-3 py-1.5 border border-cyan-400/30 bg-cyan-400/10 rounded text-xs text-cyan-300 font-mono opacity-0 group-hover:opacity-100 transition-all duration-300"
                      whileHover={{ boxShadow: '0 0 10px rgba(6, 182, 212, 0.3)' }}
                      onClick={() => setActiveView('tasks')}
                    >
                      CONNECT
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          </div>
        );
        
      case 'tasks':
        return (
          <div className="p-4">
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
            >
              <h3 className="text-sm text-cyan-400 font-mono mb-1">MISSION PROTOCOLS</h3>
              <p className="text-gray-400 text-xs font-mono">Available system operations</p>
            </motion.div>
            
            <div className="grid grid-cols-2 gap-3">
              {quickTasks.map((task, index) => (
                <motion.button
                  key={task.id}
                  className="group p-4 border border-gray-600/30 bg-white/5 rounded-lg hover:border-cyan-400/30 hover:bg-cyan-400/5 transition-all duration-300 text-left"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(6, 182, 212, 0.2)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  <task.icon className="w-6 h-6 text-cyan-400 mb-2 group-hover:text-cyan-300 transition-colors" />
                  <h4 className="text-xs font-mono text-gray-100 group-hover:text-cyan-300 transition-colors">
                    {task.label}
                  </h4>
                  <div className="w-full h-0.5 bg-gray-700 rounded-full mt-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                      initial={{ width: 0 }}
                      animate={{ width: '60%' }}
                      transition={{ delay: 1.5 + index * 0.1, duration: 0.8 }}
                    />
                  </div>
                </motion.button>
              ))}
            </div>
            
            <motion.button
              className="w-full mt-4 p-3 border border-cyan-400/50 bg-gradient-to-r from-cyan-400/20 to-blue-600/20 rounded-lg text-cyan-300 font-mono text-xs hover:from-cyan-400/30 hover:to-blue-600/30 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7 }}
              whileHover={{ boxShadow: '0 0 30px rgba(6, 182, 212, 0.3)' }}
              onClick={() => setActiveView('tutorial')}
            >
              RETURN TO BRIEFING
            </motion.button>
          </div>
        );
    }
  };

  return (
    <motion.div
      className="h-full backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-2xl relative overflow-hidden"
      initial={{ y: -400, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Holographic border effect */}
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          boxShadow: 'inset 0 0 60px rgba(6, 182, 212, 0.1), 0 0 60px rgba(6, 182, 212, 0.2)',
        }}
      />
      
      {/* Animated corner accents */}
      <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-cyan-400/60 rounded-tl-lg" />
      <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400/60 rounded-tr-lg" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-400/60 rounded-bl-lg" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-400/60 rounded-br-lg" />
      
      {/* Subtle animated grid pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 h-full">
        {renderContent()}
      </div>
      
      {/* Navigation dots */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        {(['tutorial', 'users', 'tasks'] as const).map((view) => (
          <button
            key={view}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              activeView === view 
                ? 'bg-cyan-400 shadow-lg shadow-cyan-400/50' 
                : 'bg-gray-600 hover:bg-cyan-400/50'
            }`}
            onClick={() => setActiveView(view)}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}