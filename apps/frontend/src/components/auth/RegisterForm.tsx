import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { AuthInput } from './AuthInput';
import { AuthButton } from './AuthButton';
import { showToast } from './Toast';
import { authService } from '@/lib/auth';
import { extractApiError, isValidEmail, validatePassword, type ApiError } from '@/lib/utils';
import { AxiosError } from 'axios';

interface RegisterFormProps {
  onSuccess: () => void;
}

export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else {
      const passwordValidation = validatePassword(password);
      if (!passwordValidation.isValid) {
        newErrors.password = passwordValidation.message!;
      }
    }

    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!acceptTerms) {
      newErrors.terms = 'You must accept the terms to continue';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      // Call register API
      const { user } = await authService.register({
        email,
        password,
        password_confirm: confirmPassword
      });
      
      // Show success message
      showToast({
        variant: 'success',
        title: 'Neural Link Created',
        message: `Welcome, ${user.email}! Your neural identity has been established.`
      });

      // Navigate to chat
      onSuccess();

    } catch (error) {
      console.error('Register error:', error);
      
      const errorMessage = extractApiError(error as ApiError);
      showToast({
        variant: 'error',
        title: 'Registration Failed',
        message: errorMessage
      });

      // Set field-specific errors if available
      if (error instanceof AxiosError && error.response?.data?.errors) {
        const apiErrors = error.response.data.errors;
        const fieldErrors: { [key: string]: string } = {};
        
        apiErrors.forEach((err: { loc?: string[]; msg?: string; message?: string }) => {
          if (err.loc && err.loc.length > 1) {
            const field = err.loc[1];
            if (['email', 'password', 'password_confirm'].includes(field)) {
              const fieldName = field === 'password_confirm' ? 'confirmPassword' : field;
              fieldErrors[fieldName] = err.msg || errorMessage;
            }
          }
        });
        
        if (Object.keys(fieldErrors).length > 0) {
          setErrors(fieldErrors);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" onKeyDown={handleKeyPress}>
      {/* Email Input */}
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
          id="register-email"
          type="email"
          placeholder="Neural Contact Protocol"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={Mail}
          required
          error={errors.email}
        />
        {errors.email && (
          <motion.p
            className="text-red-400 text-xs font-mono mt-1 ml-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {errors.email}
          </motion.p>
        )}
      </motion.div>

      {/* Password Input */}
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
          id="register-password"
          type={showPassword ? "text" : "password"}
          placeholder="Primary Access Code"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={Lock}
          rightIcon={showPassword ? EyeOff : Eye}
          onRightIconClick={() => setShowPassword(!showPassword)}
          required
          error={errors.password}
        />
        {errors.password && (
          <motion.p
            className="text-red-400 text-xs font-mono mt-1 ml-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {errors.password}
          </motion.p>
        )}
      </motion.div>

      {/* Confirm Password Input */}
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
          id="register-confirm-password"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Verify Access Code"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          icon={Lock}
          rightIcon={showConfirmPassword ? EyeOff : Eye}
          onRightIconClick={() => setShowConfirmPassword(!showConfirmPassword)}
          required
          error={errors.confirmPassword}
        />
        {errors.confirmPassword && (
          <motion.p
            className="text-red-400 text-xs font-mono mt-1 ml-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {errors.confirmPassword}
          </motion.p>
        )}
      </motion.div>

      {/* Terms Acceptance */}
      <motion.div
        className="flex items-start gap-3 p-4 rounded-xl backdrop-blur-xl bg-white/5 border border-cyan-400/20"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ 
          duration: 0.5, 
          ease: [0.17, 0.9, 0.2, 1],
          delay: 0.34 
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
          {errors.terms && (
            <motion.p
              className="text-red-400 text-xs font-mono mt-1"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {errors.terms}
            </motion.p>
          )}
        </div>
      </motion.div>

      {/* Submit Button */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ 
          duration: 0.5, 
          ease: [0.17, 0.9, 0.2, 1],
          delay: 0.4 
        }}
      >
        <AuthButton
          type="submit"
          isLoading={isLoading}
          disabled={!email || !password || !confirmPassword || !acceptTerms || isLoading}
        >
          ESTABLISH NEURAL CONNECTION
        </AuthButton>
      </motion.div>
    </form>
  );
}
