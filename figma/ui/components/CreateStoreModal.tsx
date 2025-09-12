import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
}

interface CreateStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateStoreModal({ isOpen, onClose }: CreateStoreModalProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const botQuestions = [
    "Welcome to the Neural Store Builder! I'll help you create your virtual storefront. What type of business are you planning to create?",
    "Excellent! What products or services will you be offering? Be as detailed as you'd like.",
    "Great choice! Who is your target audience? Describe your ideal customers.",
    "Perfect! What's your brand personality? Should it be professional, casual, luxury, or something else?",
    "Wonderful! What colors and design style appeal to you for your brand?",
    "Amazing! I'm now generating your virtual storefront based on your responses. This is truly spectacular!"
  ];

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial bot message
      setTimeout(() => {
        addBotMessage(botQuestions[0]);
      }, 1000);
    }
  }, [isOpen]);

  const addBotMessage = (content: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        type: 'bot',
        content,
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, 1500);
  };

  const addUserMessage = (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newMessage]);
    setCurrentInput('');

    // Advance to next question
    setTimeout(() => {
      const nextStep = currentStep + 1;
      if (nextStep < botQuestions.length) {
        setCurrentStep(nextStep);
        addBotMessage(botQuestions[nextStep]);
      }
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentInput.trim()) {
      addUserMessage(currentInput.trim());
    }
  };

  const handleClose = () => {
    setMessages([]);
    setCurrentInput('');
    setCurrentStep(0);
    setIsTyping(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
      >
        <motion.div
          className="w-full max-w-4xl h-[85vh] backdrop-blur-xl bg-white/5 border border-purple-400/20 rounded-3xl relative overflow-hidden"
          initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          exit={{ scale: 0.8, opacity: 0, rotateY: 15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Holographic corners */}
          <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-purple-400/40 rounded-tl-3xl" />
          <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-purple-400/40 rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-purple-400/40 rounded-bl-3xl" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-purple-400/40 rounded-br-3xl" />

          {/* Ambient glow with purple theme */}
          <div className="absolute -inset-px bg-gradient-to-r from-purple-400/10 via-pink-400/5 to-purple-400/10 rounded-3xl blur-lg" />

          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-purple-400/30 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [-10, -20, -10],
                  opacity: [0.3, 0.8, 0.3],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Header */}
          <div className="p-6 border-b border-purple-400/20 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl text-purple-400 font-mono mb-1">NEURAL STORE BUILDER</h2>
                <p className="text-gray-400 font-mono text-sm">AI-Powered Storefront Generator</p>
              </div>
              <motion.button
                className="w-10 h-10 rounded-full backdrop-blur-xl bg-white/5 border border-purple-400/20 flex items-center justify-center hover:bg-white/10 transition-colors"
                onClick={handleClose}
                whileHover={{ scale: 1.05, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-5 h-5 text-purple-400" />
              </motion.button>
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col relative z-10">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <AnimatePresence mode="popLayout">
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <div className={`max-w-[70%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                      {/* Avatar */}
                      <div className={`flex items-end gap-3 ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.type === 'user' 
                            ? 'bg-cyan-400/20 border border-cyan-400/30' 
                            : 'bg-purple-400/20 border border-purple-400/30'
                        }`}>
                          {message.type === 'user' ? (
                            <User className="w-4 h-4 text-cyan-400" />
                          ) : (
                            <Bot className="w-4 h-4 text-purple-400" />
                          )}
                        </div>

                        {/* Message bubble */}
                        <motion.div
                          className={`p-4 rounded-2xl backdrop-blur-xl relative ${
                            message.type === 'user'
                              ? 'bg-cyan-400/10 border border-cyan-400/20 rounded-br-sm'
                              : 'bg-purple-400/10 border border-purple-400/20 rounded-bl-sm'
                          }`}
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          {/* Message glow */}
                          <div className={`absolute -inset-px rounded-2xl blur-sm ${
                            message.type === 'user'
                              ? 'bg-gradient-to-r from-cyan-400/5 to-blue-400/5'
                              : 'bg-gradient-to-r from-purple-400/5 to-pink-400/5'
                          }`} />
                          
                          <p className={`relative z-10 font-mono text-sm ${
                            message.type === 'user' ? 'text-cyan-300' : 'text-purple-300'
                          }`}>
                            {message.content}
                          </p>

                          {/* Timestamp */}
                          <p className="text-xs text-gray-500 mt-2 font-mono">
                            {message.timestamp.toLocaleTimeString()}
                          </p>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <motion.div
                    className="flex justify-start"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="flex items-end gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-400/20 border border-purple-400/30 flex items-center justify-center">
                        <Bot className="w-4 h-4 text-purple-400" />
                      </div>
                      <div className="p-4 rounded-2xl backdrop-blur-xl bg-purple-400/10 border border-purple-400/20 rounded-bl-sm">
                        <div className="flex gap-1">
                          {[...Array(3)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="w-2 h-2 bg-purple-400 rounded-full"
                              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-purple-400/20">
              <form onSubmit={handleSubmit} className="flex gap-4">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    placeholder="Share your vision..."
                    className="w-full h-12 px-4 pr-12 bg-white/5 border border-purple-400/20 rounded-xl text-gray-200 placeholder-gray-400 font-mono focus:border-purple-400/40 focus:outline-none transition-colors"
                    disabled={isTyping}
                  />
                  <motion.div
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    animate={{ rotate: isTyping ? 360 : 0 }}
                    transition={{ duration: 1, repeat: isTyping ? Infinity : 0, ease: "linear" }}
                  >
                    <div className="w-6 h-6 rounded-full border-2 border-purple-400/20 border-t-purple-400/60" />
                  </motion.div>
                </div>
                <motion.button
                  type="submit"
                  className="h-12 px-6 bg-gradient-to-r from-purple-400/20 to-pink-400/20 border border-purple-400/30 rounded-xl text-purple-400 font-mono hover:from-purple-400/30 hover:to-pink-400/30 transition-all duration-300 disabled:opacity-50"
                  disabled={isTyping || !currentInput.trim()}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}