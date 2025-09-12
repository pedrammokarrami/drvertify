import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { AuthInput } from './AuthInput';
import { AuthButton } from './AuthButton';
import { showToast } from './Toast';
import { authService } from '@/lib/auth';
import { extractApiError, isValidEmail, type ApiError } from '@/lib/utils';
import { AxiosError } from 'axios';

interface LoginFormProps {
  onSuccess: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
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
      // Call login API
      const { user } = await authService.login({ email, password });
      
      // Show success message
      showToast({
        variant: 'success',
        title: 'Neural Link Active',
        message: `Welcome back, ${user.email}`
      });

      // Navigate to chat
      onSuccess();

    } catch (error) {
      console.error('Login error:', error);
      
      const errorMessage = extractApiError(error as ApiError);
      showToast({
        variant: 'error',
        title: 'Access Denied',
        message: errorMessage
      });

      // Set field-specific errors if available
      if (error instanceof AxiosError && error.response?.data?.errors) {
        const apiErrors = error.response.data.errors;
        const fieldErrors: { [key: string]: string } = {};
        
        apiErrors.forEach((err: { loc?: string[]; msg?: string; message?: string }) => {
          if (err.loc && err.loc.length > 1) {
            const field = err.loc[1];
            if (field === 'email' || field === 'password') {
              fieldErrors[field] = err.msg || errorMessage;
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
          id="login-email"
          type="email"
          placeholder="Neural ID / Email"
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
          id="login-password"
          type={showPassword ? "text" : "password"}
          placeholder="Access Code"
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

      {/* Submit Button */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ 
          duration: 0.5, 
          ease: [0.17, 0.9, 0.2, 1],
          delay: 0.3 
        }}
      >
        <AuthButton
          type="submit"
          isLoading={isLoading}
          disabled={!email || !password || isLoading}
        >
          INITIALIZE CONNECTION
        </AuthButton>
      </motion.div>
    </form>
  );
}
