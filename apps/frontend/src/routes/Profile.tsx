import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Edit3, User, Mail, Shield, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CosmicBackground } from '@/components/CosmicBackground';
import { authService, User as UserType } from '@/lib/auth';
import api from '@/lib/api';
import { showToast } from '@/components/auth/Toast';

export function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserType | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [editForm, setEditForm] = useState({
    display_name: '',
    avatar_url: '',
  });

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userData = authService.getUser() || await authService.getCurrentUser();
        setUser(userData);
        setEditForm({
          display_name: userData.email.split('@')[0] || '',
          avatar_url: '',
        });
      } catch (error) {
        console.error('Error loading user:', error);
        showToast({
          variant: 'error',
          title: 'Error',
          message: 'Failed to load user profile'
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const handleSave = async () => {
    if (!user) return;

    try {
      // Try to update user profile
      const updatedUser = await api.patch('/users/me', editForm);
      setUser(updatedUser.data);
      authService.setUser(updatedUser.data);
      setIsEditing(false);
      showToast({
        variant: 'success',
        title: 'Profile Updated',
        message: 'Your profile has been updated successfully'
      });
    } catch (error) {
      // If PATCH is not available, show read-only message
      showToast({
        variant: 'info',
        title: 'Read-Only Mode',
        message: 'Profile editing is not available in this version'
      });
      setIsEditing(false);
    }
  };

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      authService.clearSession();
      navigate('/auth');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-black">
        <CosmicBackground />
        <div className="relative z-10 min-h-screen flex items-center justify-center">
          <motion.div
            className="w-16 h-16 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      <CosmicBackground />
      
      <div className="relative z-10 min-h-screen flex flex-col justify-center items-center px-6 py-8 sm:px-8 sm:py-12 lg:px-12">
        {/* Back Button */}
        <motion.button
          className="absolute top-6 left-6 sm:top-8 sm:left-8 w-10 h-10 sm:w-12 sm:h-12 rounded-full backdrop-blur-xl bg-white/5 border border-cyan-400/20 flex items-center justify-center group hover:bg-white/10 transition-all duration-300"
          onClick={() => navigate('/home')}
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-full blur-sm" />
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 relative z-10" />
        </motion.button>

        {/* Main Profile Card */}
        <motion.div
          className="w-full max-w-md sm:max-w-lg backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative overflow-hidden"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Holographic corner accents */}
          <div className="absolute top-0 left-0 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-t-2 border-cyan-400/40 rounded-tl-2xl sm:rounded-tl-3xl" />
          <div className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-t-2 border-cyan-400/40 rounded-tr-2xl sm:rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 border-l-2 border-b-2 border-cyan-400/40 rounded-bl-2xl sm:rounded-bl-3xl" />
          <div className="absolute bottom-0 right-0 w-12 h-12 sm:w-16 sm:h-16 border-r-2 border-b-2 border-cyan-400/40 rounded-br-2xl sm:rounded-br-3xl" />

          {/* Ambient glow */}
          <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/10 via-transparent to-purple-400/10 rounded-2xl sm:rounded-3xl blur-lg" />
          
          {/* Profile Avatar Section */}
          <motion.div
            className="flex flex-col items-center mb-8 sm:mb-12"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="relative mb-4 sm:mb-6">
              {/* Avatar container with multiple glow layers */}
              <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full backdrop-blur-xl bg-gradient-to-br from-cyan-400/20 to-purple-400/20 border-2 border-cyan-400/30 flex items-center justify-center relative overflow-hidden">
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-full blur-xl" />
                <User className="w-12 h-12 sm:w-16 sm:h-16 lg:w-18 lg:h-18 text-cyan-400 relative z-10" />
                
                {/* Rotating glow ring */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `conic-gradient(from 0deg, transparent 0deg, rgba(6, 182, 212, 0.4) 30deg, transparent 60deg)`
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </div>

            {/* Profile Info */}
            <div className="text-center px-4">
              <h1 className="text-xl sm:text-2xl lg:text-3xl text-cyan-400 font-mono mb-1 sm:mb-2">
                {user?.email.split('@')[0] || 'NEURAL COMMANDER'}
              </h1>
              <p className="text-gray-400 font-mono text-xs sm:text-sm">
                ID: {user?.id} • Status: Active
              </p>
            </div>
          </motion.div>

          {/* Profile Details */}
          <motion.div
            className="space-y-4 mb-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <div className="flex items-center gap-3 p-4 rounded-xl backdrop-blur-xl bg-white/5 border border-cyan-400/20">
              <Mail className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-gray-300 font-mono text-sm">{user?.email}</p>
                <p className="text-gray-500 font-mono text-xs">Neural Contact Protocol</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl backdrop-blur-xl bg-white/5 border border-cyan-400/20">
              <Shield className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-gray-300 font-mono text-sm">{user?.wallet_id}</p>
                <p className="text-gray-500 font-mono text-xs">Quantum Wallet ID</p>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <motion.button
              className="w-full h-16 sm:h-20 px-4 sm:px-6 rounded-xl sm:rounded-2xl backdrop-blur-xl border border-cyan-400/20 bg-white/5 hover:bg-white/10 hover:border-cyan-400/40 transition-all duration-300 relative overflow-hidden group"
              onClick={() => setIsEditing(!isEditing)}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-3 sm:gap-4 h-full relative z-10">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 bg-cyan-400/20 border border-cyan-400/30">
                  <Edit3 className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <h3 className="font-mono text-sm sm:text-base mb-0.5 sm:mb-1 truncate text-cyan-400">
                    {isEditing ? 'CANCEL EDIT' : 'EDIT PROFILE'}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm truncate">
                    {isEditing ? 'Discard changes' : 'Modify your neural identity'}
                  </p>
                </div>
              </div>
            </motion.button>

            {isEditing && (
              <motion.div
                className="space-y-4 p-4 rounded-xl backdrop-blur-xl bg-white/5 border border-cyan-400/20"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div>
                  <label className="block text-cyan-400 font-mono text-sm mb-2">Display Name</label>
                  <input
                    type="text"
                    value={editForm.display_name}
                    onChange={(e) => setEditForm(prev => ({ ...prev, display_name: e.target.value }))}
                    className="w-full bg-transparent border border-gray-600/30 rounded-lg px-3 py-2 text-gray-100 placeholder-gray-500 focus:border-cyan-400/50 focus:outline-none transition-all duration-300 font-mono text-sm"
                    placeholder="Enter display name"
                  />
                </div>
                <div>
                  <label className="block text-cyan-400 font-mono text-sm mb-2">Avatar URL</label>
                  <input
                    type="url"
                    value={editForm.avatar_url}
                    onChange={(e) => setEditForm(prev => ({ ...prev, avatar_url: e.target.value }))}
                    className="w-full bg-transparent border border-gray-600/30 rounded-lg px-3 py-2 text-gray-100 placeholder-gray-500 focus:border-cyan-400/50 focus:outline-none transition-all duration-300 font-mono text-sm"
                    placeholder="Enter avatar URL"
                  />
                </div>
                <button
                  onClick={handleSave}
                  className="w-full py-3 bg-cyan-400/20 border border-cyan-400/40 rounded-lg text-cyan-400 font-mono text-sm hover:bg-cyan-400/30 transition-all duration-300"
                >
                  SAVE CHANGES
                </button>
              </motion.div>
            )}

            <motion.button
              className="w-full h-16 sm:h-20 px-4 sm:px-6 rounded-xl sm:rounded-2xl backdrop-blur-xl border border-red-400/20 bg-red-500/5 hover:bg-red-500/10 hover:border-red-400/40 transition-all duration-300 relative overflow-hidden group"
              onClick={handleLogout}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-3 sm:gap-4 h-full relative z-10">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 bg-red-400/20 border border-red-400/30">
                  <LogOut className="w-5 h-5 sm:w-6 sm:h-6 text-red-400" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <h3 className="font-mono text-sm sm:text-base mb-0.5 sm:mb-1 truncate text-red-400">
                    LOGOUT
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm truncate">
                    Disconnect from neural network
                  </p>
                </div>
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
