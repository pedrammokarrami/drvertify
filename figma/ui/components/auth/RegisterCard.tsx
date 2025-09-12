import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AuthInput } from './AuthInput';
import { AuthButton } from './AuthButton';
import { SocialButton } from './SocialButton';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, User, Shield } from 'lucide-react';
import { showToast } from './Toast';

interface RegisterCardProps {
  onRegister: () => void;
  onBackToLogin: () => void;
}

export function RegisterCard({ onRegister, onBackToLogin }: RegisterCardProps) {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      showToast({
        variant: 'error',
        title: 'Access Denied',
        message: 'Neural codes do not match. Please verify your access sequence.'
      });
      return;
    }

    if (!acceptTerms) {
      showToast({
        variant: 'warning',
        title: 'Protocol Required',
        message: 'You must accept the Neural Network Terms to proceed.'
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      showToast({
        variant: 'success',
        title: 'Neural Link Created',
        message: 'Your neural identity has been successfully established.'
      });
      setTimeout(() => {
        onRegister();
      }, 1500);
    }, 2000);
  };

  const handleSocialRegister = (provider: string) => {
    console.log(`Registering with ${provider}`);
    // Simulate social registration
    setTimeout(() => {
      onRegister();
    }, 1000);
  };

  return (
    <motion.div
      className="backdrop-blur-[26px] bg-white/[0.06] border border-cyan-400/70 rounded-3xl p-6 sm:p-8 relative overflow-hidden"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ 
        duration: 0.6, 
        ease: [0.17, 0.9, 0.2, 1],
        delay: 0.3 
      }}
    >
      {/* Holographic corners */}
      <div className="absolute top-0 left-0 w-8 h-8 sm:w-12 sm:h-12 border-l-2 border-t-2 border-cyan-400/60 rounded-tl-3xl" />
      <div className="absolute top-0 right-0 w-8 h-8 sm:w-12 sm:h-12 border-r-2 border-t-2 border-cyan-400/60 rounded-tr-3xl" />
      <div className="absolute bottom-0 left-0 w-8 h-8 sm:w-12 sm:h-12 border-l-2 border-b-2 border-cyan-400/60 rounded-bl-3xl" />
      <div className="absolute bottom-0 right-0 w-8 h-8 sm:w-12 sm:h-12 border-r-2 border-b-2 border-cyan-400/60 rounded-br-3xl" />

      {/* Neon glow */}
      <div className="absolute -inset-[1.5px] bg-gradient-to-r from-cyan-400/20 via-cyan-400/5 to-cyan-400/20 rounded-3xl blur-sm" />
      <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400/10 via-transparent to-cyan-400/10 rounded-3xl blur-lg" />

      {/* Content */}
      <div className="relative z-10">
        {/* Back Button */}
        <motion.button
          className="absolute -top-2 -left-2 w-10 h-10 sm:w-12 sm:h-12 rounded-full backdrop-blur-xl bg-white/5 border border-cyan-400/20 flex items-center justify-center group hover:bg-white/10 transition-all duration-300"
          onClick={onBackToLogin}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-full blur-sm" />
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 relative z-10" />
        </motion.button>

        {/* Logo/App Name */}
        <motion.div
          className="text-center mb-6 sm:mb-8 pt-4"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            duration: 0.5, 
            ease: [0.17, 0.9, 0.2, 1],
            delay: 0 
          }}
        >
          <div className="flex items-center justify-center mb-3">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full backdrop-blur-xl bg-gradient-to-br from-cyan-400/20 to-purple-400/20 border border-cyan-400/30 flex items-center justify-center relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-full blur-sm" />
              <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-400 relative z-10" />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl text-cyan-400 font-mono mb-2">CREATE NEURAL ID</h1>
          <p className="text-gray-400 font-mono text-xs sm:text-sm">Initialize New Neural Network Identity</p>
        </motion.div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 mb-6">
          {/* Username Input */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ 
              duration: 0.5, 
              ease: [0.17, 0.9, 0.2, 1],
              delay: 0.16 
            }}
          >
            <AuthInput
              type="text"
              placeholder="Neural Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              icon={User}
              required
            />
          </motion.div>

          {/* Email Input */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ 
              duration: 0.5, 
              ease: [0.17, 0.9, 0.2, 1],
              delay: 0.22 
            }}
          >
            <AuthInput
              type="email"
              placeholder="Neural Contact Protocol"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
              required
            />
          </motion.div>

          {/* Password Input */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ 
              duration: 0.5, 
              ease: [0.17, 0.9, 0.2, 1],
              delay: 0.28 
            }}
          >
            <AuthInput
              type={showPassword ? "text" : "password"}
              placeholder="Primary Access Code"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={Lock}
              rightIcon={showPassword ? EyeOff : Eye}
              onRightIconClick={() => setShowPassword(!showPassword)}
              required
            />
          </motion.div>

          {/* Confirm Password */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ 
              duration: 0.5, 
              ease: [0.17, 0.9, 0.2, 1],
              delay: 0.34 
            }}
          >
            <AuthInput
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Verify Access Code"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              icon={Lock}
              rightIcon={showConfirmPassword ? EyeOff : Eye}
              onRightIconClick={() => setShowConfirmPassword(!showConfirmPassword)}
              required
            />
          </motion.div>

          {/* Terms Acceptance */}
          <motion.div
            className="flex items-start gap-3 p-4 rounded-xl backdrop-blur-xl bg-white/5 border border-cyan-400/20"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ 
              duration: 0.5, 
              ease: [0.17, 0.9, 0.2, 1],
              delay: 0.4 
            }}
          >
            <button
              type="button"
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                acceptTerms 
                  ? 'bg-cyan-400/20 border-cyan-400/60' 
                  : 'border-gray-400/40 hover:border-cyan-400/40'
              }`}
              onClick={() => setAcceptTerms(!acceptTerms)}
            >
              {acceptTerms && (
                <motion.svg
                  className="w-3 h-3 text-cyan-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </motion.svg>
              )}
            </button>
            <div className="flex-1">
              <p className="text-gray-300 font-mono text-xs sm:text-sm leading-relaxed">
                I accept the <span className="text-cyan-400 underline cursor-pointer hover:text-cyan-300">Neural Network Terms</span> and 
                <span className="text-cyan-400 underline cursor-pointer hover:text-cyan-300"> Data Processing Protocols</span>
              </p>
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ 
              duration: 0.5, 
              ease: [0.17, 0.9, 0.2, 1],
              delay: 0.46 
            }}
          >
            <AuthButton
              type="submit"
              isLoading={isLoading}
              disabled={!email || !username || !password || !confirmPassword || !acceptTerms}
            >
              ESTABLISH NEURAL CONNECTION
            </AuthButton>
          </motion.div>
        </form>

        {/* Social Register */}
        <motion.div
          className="space-y-3"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            duration: 0.5, 
            ease: [0.17, 0.9, 0.2, 1],
            delay: 0.52 
          }}
        >
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-cyan-400/20"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-black px-4 text-gray-400 font-mono">OR REGISTER VIA</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <SocialButton
              provider="google"
              onClick={() => handleSocialRegister('google')}
              delay={0.52}
            />
            <SocialButton
              provider="apple"
              onClick={() => handleSocialRegister('apple')}
              delay={0.56}
            />
            <SocialButton
              provider="microsoft"
              onClick={() => handleSocialRegister('microsoft')}
              delay={0.6}
            />
          </div>
        </motion.div>

        {/* Back to Login */}
        <motion.div
          className="text-center mt-6 pt-4 border-t border-cyan-400/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-gray-400 font-mono text-xs sm:text-sm">
            Already have a Neural ID?{' '}
            <button
              type="button"
              onClick={onBackToLogin}
              className="text-cyan-400 hover:text-cyan-300 underline transition-colors"
            >
              Initialize Connection
            </button>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}