import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Mic, Bot, Users } from 'lucide-react';
import { CosmicBackground } from '@/components/CosmicBackground';
import { ChatMessage } from '@/components/chat/ChatMessage';
import { ScrollArea } from '@/components/ui/scroll-area';
import { createWebSocketConnection, WebSocketService } from '@/lib/ws';
import api from '@/lib/api';
import { showToast } from '@/components/auth/Toast';

interface Message {
  id: string;
  message: string;
  isUser: boolean;
  timestamp: string;
}

interface BotChatRequest {
  message: string;
  model?: string;
  app_id?: string;
}

interface BotChatResponse {
  reply: string;
  meta?: Record<string, unknown>;
}

export function Chat() {
  const [activeTab, setActiveTab] = useState<'bot' | 'user'>('bot');
  const [botMessage, setBotMessage] = useState('');
  const [userMessage, setUserMessage] = useState('');
  const [botMessages, setBotMessages] = useState<Message[]>([]);
  const [userMessages, setUserMessages] = useState<Message[]>([]);
  const [isBotLoading, setIsBotLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [wsConnection, setWsConnection] = useState<WebSocketService | null>(null);
  const [isWsConnected, setIsWsConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [botMessages, userMessages]);

  // Initialize WebSocket connection for user-to-user chat
  useEffect(() => {
    const roomId = 'general'; // You can make this dynamic
    const ws = createWebSocketConnection(roomId, {
      onMessage: (message) => {
        const newMessage: Message = {
          id: Date.now().toString(),
          message: message.body,
          isUser: false,
          timestamp: new Date(message.created_at).toLocaleTimeString(),
        };
        setUserMessages(prev => [...prev, newMessage]);
      },
      onConnect: () => {
        setIsWsConnected(true);
        showToast({
          variant: 'success',
          title: 'Chat Connected',
          message: 'User-to-user chat is now active'
        });
      },
      onDisconnect: () => {
        setIsWsConnected(false);
        showToast({
          variant: 'warning',
          title: 'Chat Disconnected',
          message: 'Attempting to reconnect...'
        });
      },
      onError: () => {
        showToast({
          variant: 'error',
          title: 'Connection Error',
          message: 'Failed to connect to chat server'
        });
      }
    });

    ws.connect();
    setWsConnection(ws);

    return () => {
      ws.disconnect();
    };
  }, []);

  const handleBotSend = async () => {
    if (!botMessage.trim() || isBotLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      message: botMessage,
      isUser: true,
      timestamp: new Date().toLocaleTimeString(),
    };

    setBotMessages(prev => [...prev, userMsg]);
    setBotMessage('');
    setIsBotLoading(true);

    try {
      const request: BotChatRequest = {
        message: userMsg.message,
        model: 'gpt-4',
        app_id: import.meta.env.VITE_DEFAULT_APP_ID || 'drvetify'
      };

      const response = await api.post<BotChatResponse>('/bots/chat', request);
      
      const botReply: Message = {
        id: (Date.now() + 1).toString(),
        message: response.data.reply,
        isUser: false,
        timestamp: new Date().toLocaleTimeString(),
      };

      // Simulate typing delay
      setTimeout(() => {
        setBotMessages(prev => [...prev, botReply]);
        setIsBotLoading(false);
      }, 1000);

    } catch (error) {
      console.error('Bot chat error:', error);
      showToast({
        variant: 'error',
        title: 'Bot Error',
        message: 'Failed to get response from bot'
      });
      setIsBotLoading(false);
    }
  };

  const handleUserSend = () => {
    if (!userMessage.trim() || !wsConnection) return;

    const message = {
      from_user: 'current_user', // You'd get this from auth
      to_user: 'all',
      body: userMessage,
      created_at: new Date().toISOString(),
    };

    wsConnection.send(message);

    const userMsg: Message = {
      id: Date.now().toString(),
      message: userMessage,
      isUser: true,
      timestamp: new Date().toLocaleTimeString(),
    };

    setUserMessages(prev => [...prev, userMsg]);
    setUserMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent, type: 'bot' | 'user') => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (type === 'bot') {
        handleBotSend();
      } else {
        handleUserSend();
      }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      <CosmicBackground />
      
      <div className="relative z-10 h-screen flex flex-col">
        {/* Header */}
        <motion.div
          className="p-4 border-b border-cyan-400/20 backdrop-blur-xl bg-black/20"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between">
            <h1 className="text-cyan-400 font-mono text-xl">NEURAL CHAT INTERFACE</h1>
            <div className="flex items-center gap-2">
              <motion.div
                className={`w-2 h-2 rounded-full ${isWsConnected ? 'bg-green-400' : 'bg-red-400'}`}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className={`text-xs font-mono ${isWsConnected ? 'text-green-400' : 'text-red-400'}`}>
                {isWsConnected ? 'CONNECTED' : 'DISCONNECTED'}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          className="flex border-b border-cyan-400/20"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <button
            className={`flex-1 py-4 px-6 font-mono text-sm transition-all duration-300 ${
              activeTab === 'bot'
                ? 'text-cyan-400 border-b-2 border-cyan-400 bg-cyan-400/5'
                : 'text-gray-400 hover:text-gray-300'
            }`}
            onClick={() => setActiveTab('bot')}
          >
            <Bot className="w-4 h-4 inline mr-2" />
            BOT CHAT
          </button>
          <button
            className={`flex-1 py-4 px-6 font-mono text-sm transition-all duration-300 ${
              activeTab === 'user'
                ? 'text-cyan-400 border-b-2 border-cyan-400 bg-cyan-400/5'
                : 'text-gray-400 hover:text-gray-300'
            }`}
            onClick={() => setActiveTab('user')}
          >
            <Users className="w-4 h-4 inline mr-2" />
            USER CHAT
          </button>
        </motion.div>

        {/* Chat Content */}
        <div className="flex-1 flex">
          {/* Bot Chat */}
          {activeTab === 'bot' && (
            <motion.div
              className="flex-1 flex flex-col"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Messages */}
              <div className="flex-1 p-4 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="pr-4 pb-4">
                    {botMessages.map((msg, index) => (
                      <ChatMessage
                        key={msg.id}
                        message={msg.message}
                        isUser={msg.isUser}
                        timestamp={msg.timestamp}
                        delay={index * 0.1}
                      />
                    ))}
                    {isBotLoading && (
                      <motion.div
                        className="flex justify-start mb-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <div className="bg-white/5 border border-gray-600/30 rounded-2xl px-4 py-3 backdrop-blur-xl">
                          <div className="flex items-center gap-2">
                            <motion.div
                              className="w-2 h-2 bg-cyan-400 rounded-full"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 1, repeat: Infinity }}
                            />
                            <motion.div
                              className="w-2 h-2 bg-cyan-400 rounded-full"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                            />
                            <motion.div
                              className="w-2 h-2 bg-cyan-400 rounded-full"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>
              </div>

              {/* Input */}
              <motion.div
                className="p-4 border-t border-cyan-400/20 backdrop-blur-xl bg-black/20"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={botMessage}
                    onChange={(e) => setBotMessage(e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, 'bot')}
                    placeholder="Ask the neural bot..."
                    className="flex-1 bg-transparent border border-gray-600/30 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-cyan-400/50 focus:outline-none transition-all duration-300 font-mono text-sm"
                    disabled={isBotLoading}
                  />
                  <motion.button
                    className="p-3 rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/20 transition-all duration-300"
                    onClick={handleBotSend}
                    disabled={!botMessage.trim() || isBotLoading}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Send className="w-5 h-5" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* User Chat */}
          {activeTab === 'user' && (
            <motion.div
              className="flex-1 flex flex-col"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Messages */}
              <div className="flex-1 p-4 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="pr-4 pb-4">
                    {userMessages.map((msg, index) => (
                      <ChatMessage
                        key={msg.id}
                        message={msg.message}
                        isUser={msg.isUser}
                        timestamp={msg.timestamp}
                        delay={index * 0.1}
                      />
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>
              </div>

              {/* Input */}
              <motion.div
                className="p-4 border-t border-cyan-400/20 backdrop-blur-xl bg-black/20"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="flex items-center gap-3">
                  <motion.button
                    className={`p-3 rounded-lg border transition-all duration-300 ${
                      isRecording
                        ? 'border-red-400/50 bg-red-400/10 text-red-400'
                        : 'border-gray-600/30 bg-white/5 text-gray-400 hover:border-cyan-400/30 hover:text-cyan-400'
                    }`}
                    onClick={() => setIsRecording(!isRecording)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Mic className="w-5 h-5" />
                  </motion.button>

                  <input
                    type="text"
                    value={userMessage}
                    onChange={(e) => setUserMessage(e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, 'user')}
                    placeholder="Message other users..."
                    className="flex-1 bg-transparent border border-gray-600/30 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:border-cyan-400/50 focus:outline-none transition-all duration-300 font-mono text-sm"
                    disabled={!isWsConnected}
                  />

                  <motion.button
                    className="p-3 rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/20 transition-all duration-300"
                    onClick={handleUserSend}
                    disabled={!userMessage.trim() || !isWsConnected}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Send className="w-5 h-5" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
