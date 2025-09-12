import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface AuthInputProps {
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon: LucideIcon;
  rightIcon?: LucideIcon;
  onRightIconClick?: () => void;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  id?: string;
}

export function AuthInput({
  type,
  placeholder,
  value,
  onChange,
  icon: Icon,
  rightIcon: RightIcon,
  onRightIconClick,
  required = false,
  disabled = false,
  error,
  id
}: AuthInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative">
      {/* Input container */}
      <motion.div
        className={`relative backdrop-blur-xl bg-white/5 border rounded-xl overflow-hidden transition-all duration-300 ${
          error
            ? 'border-red-400/60 bg-red-500/5'
            : isFocused
            ? 'border-cyan-400/60 bg-white/8'
            : 'border-cyan-400/20 hover:border-cyan-400/40'
        }`}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        {/* Inner shadow */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent pointer-events-none" />
        
        {/* Focus ring */}
        {isFocused && (
          <motion.div
            className="absolute -inset-px bg-gradient-to-r from-cyan-400/30 to-cyan-400/10 rounded-xl blur-sm"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          />
        )}

        {/* Left icon */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
          <Icon className={`w-5 h-5 transition-colors duration-200 ${
            isFocused ? 'text-cyan-400' : 'text-gray-400'
          }`} />
        </div>

        {/* Input field */}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          disabled={disabled}
          className={`w-full h-12 sm:h-14 pl-12 ${RightIcon ? 'pr-12' : 'pr-4'} bg-transparent text-gray-200 placeholder-gray-400 font-mono text-sm focus:outline-none relative z-10 ${
            disabled ? 'cursor-not-allowed opacity-50' : ''
          }`}
        />

        {/* Right icon */}
        {RightIcon && (
          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hover:scale-110 transition-transform duration-200"
            onClick={onRightIconClick}
            disabled={disabled}
          >
            <RightIcon className={`w-5 h-5 transition-colors duration-200 ${
              isFocused ? 'text-cyan-400' : 'text-gray-400'
            }`} />
          </button>
        )}

        {/* Scanning line effect on focus */}
        {isFocused && (
          <motion.div
            className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}
      </motion.div>

      {/* Glow effect */}
      {isFocused && (
        <motion.div
          className="absolute -inset-2 bg-gradient-to-r from-cyan-400/5 via-cyan-400/10 to-cyan-400/5 rounded-2xl blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </div>
  );
}
