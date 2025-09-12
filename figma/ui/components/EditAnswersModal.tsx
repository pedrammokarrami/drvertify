import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Edit3, Trash2, Plus } from 'lucide-react';

interface QAItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  lastModified: string;
}

interface EditAnswersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EditAnswersModal({ isOpen, onClose }: EditAnswersModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<QAItem | null>(null);
  const [qaItems, setQaItems] = useState<QAItem[]>([
    {
      id: '1',
      question: 'What is your background in AI development?',
      answer: 'I have 5+ years of experience in machine learning and neural networks...',
      category: 'Technical',
      lastModified: '2024-01-15'
    },
    {
      id: '2',
      question: 'How do you approach problem-solving?',
      answer: 'I break down complex problems into smaller, manageable components...',
      category: 'Methodology',
      lastModified: '2024-01-14'
    },
    {
      id: '3',
      question: 'What are your preferred programming languages?',
      answer: 'Python, TypeScript, and Rust for different types of projects...',
      category: 'Technical',
      lastModified: '2024-01-13'
    },
    {
      id: '4',
      question: 'How do you stay updated with technology trends?',
      answer: 'I follow research papers, attend conferences, and participate in communities...',
      category: 'Learning',
      lastModified: '2024-01-12'
    }
  ]);

  const filteredItems = qaItems.filter(item =>
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string) => {
    setQaItems(prev => prev.filter(item => item.id !== id));
  };

  const handleEdit = (item: QAItem) => {
    setSelectedItem(item);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="w-full max-w-4xl h-[80vh] backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-3xl relative overflow-hidden"
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Holographic corners */}
          <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-cyan-400/40 rounded-tl-3xl" />
          <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-cyan-400/40 rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-cyan-400/40 rounded-bl-3xl" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-cyan-400/40 rounded-br-3xl" />

          {/* Ambient glow */}
          <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/10 via-transparent to-purple-400/10 rounded-3xl blur-lg" />

          {/* Header */}
          <div className="p-6 border-b border-cyan-400/20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl text-cyan-400 font-mono">NEURAL DATABASE</h2>
              <motion.button
                className="w-10 h-10 rounded-full backdrop-blur-xl bg-white/5 border border-cyan-400/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                onClick={onClose}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-5 h-5 text-cyan-400" />
              </motion.button>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400/50" />
              <input
                type="text"
                placeholder="Search questions and answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 bg-white/5 border border-cyan-400/20 rounded-xl text-gray-200 placeholder-gray-400 font-mono focus:border-cyan-400/40 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-hidden flex">
            {/* Q&A List */}
            <div className="w-1/2 border-r border-cyan-400/20 overflow-y-auto">
              <div className="p-4 space-y-3">
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="p-4 backdrop-blur-xl bg-white/5 border border-cyan-400/10 rounded-xl hover:bg-white/10 hover:border-cyan-400/30 transition-all duration-300 cursor-pointer group"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleEdit(item)}
                  >
                    {/* Category badge */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-1 bg-cyan-400/20 text-cyan-400 text-xs font-mono rounded-lg">
                        {item.category}
                      </span>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <motion.button
                          className="w-8 h-8 rounded-lg bg-cyan-400/20 border border-cyan-400/30 flex items-center justify-center hover:bg-cyan-400/30"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(item);
                          }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Edit3 className="w-4 h-4 text-cyan-400" />
                        </motion.button>
                        <motion.button
                          className="w-8 h-8 rounded-lg bg-red-400/20 border border-red-400/30 flex items-center justify-center hover:bg-red-400/30"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(item.id);
                          }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </motion.button>
                      </div>
                    </div>

                    {/* Question */}
                    <h3 className="text-cyan-400 font-mono text-sm mb-2 line-clamp-2">
                      {item.question}
                    </h3>

                    {/* Answer preview */}
                    <p className="text-gray-400 text-xs line-clamp-2 mb-2">
                      {item.answer}
                    </p>

                    {/* Last modified */}
                    <p className="text-gray-500 text-xs font-mono">
                      Modified: {item.lastModified}
                    </p>
                  </motion.div>
                ))}

                {/* Add new button */}
                <motion.button
                  className="w-full p-4 border-2 border-dashed border-cyan-400/30 rounded-xl hover:border-cyan-400/50 hover:bg-white/5 transition-all duration-300 group"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: filteredItems.length * 0.05 }}
                >
                  <div className="flex items-center justify-center gap-2 text-cyan-400/70 group-hover:text-cyan-400">
                    <Plus className="w-5 h-5" />
                    <span className="font-mono text-sm">Add New Q&A</span>
                  </div>
                </motion.button>
              </div>
            </div>

            {/* Edit Panel */}
            <div className="w-1/2 p-6">
              {selectedItem ? (
                <motion.div
                  className="space-y-4"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  key={selectedItem.id}
                >
                  <h3 className="text-cyan-400 font-mono">EDIT ENTRY</h3>
                  
                  <div>
                    <label className="block text-gray-400 text-sm font-mono mb-2">Question:</label>
                    <textarea
                      defaultValue={selectedItem.question}
                      className="w-full h-20 p-3 bg-white/5 border border-cyan-400/20 rounded-xl text-gray-200 font-mono text-sm resize-none focus:border-cyan-400/40 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm font-mono mb-2">Answer:</label>
                    <textarea
                      defaultValue={selectedItem.answer}
                      className="w-full h-32 p-3 bg-white/5 border border-cyan-400/20 rounded-xl text-gray-200 font-mono text-sm resize-none focus:border-cyan-400/40 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm font-mono mb-2">Category:</label>
                    <input
                      type="text"
                      defaultValue={selectedItem.category}
                      className="w-full h-10 px-3 bg-white/5 border border-cyan-400/20 rounded-xl text-gray-200 font-mono text-sm focus:border-cyan-400/40 focus:outline-none"
                    />
                  </div>

                  <motion.button
                    className="w-full h-12 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 border border-cyan-400/30 rounded-xl text-cyan-400 font-mono hover:from-cyan-400/30 hover:to-purple-400/30 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    UPDATE ENTRY
                  </motion.button>
                </motion.div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400 font-mono">
                  Select an entry to edit
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}