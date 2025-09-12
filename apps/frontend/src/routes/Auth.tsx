import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoginForm } from '@/components/auth/LoginForm';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { SocialButton } from '@/components/auth/SocialButton';
import { Toast } from '@/components/auth/Toast';
import { CosmicBackground } from '@/components/CosmicBackground';
import { showToast } from '@/components/auth/Toast';
import { authService } from '@/lib/auth';

type AuthMode = 'login' | 'register';

export function Auth() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<AuthMode>(() => {
    const savedTab = sessionStorage.getItem('auth.tab') as AuthMode;
    return (savedTab === 'login' || savedTab === 'register') ? savedTab : 'login';
  });
  const [isLoading, setIsLoading] = useState(false);
  const loginFormRef = useRef<HTMLDivElement>(null);
  const registerFormRef = useRef<HTMLDivElement>(null);

  // Check if user is already authenticated on mount
  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate('/chat', { replace: true });
    }
  }, [navigate]);

  // Focus management when tab changes
  useEffect(() => {
    const focusFirstInput = () => {
      const activeFormRef = tab === 'login' ? loginFormRef : registerFormRef;
      if (activeFormRef.current) {
        const firstInput = activeFormRef.current.querySelector('input') as HTMLInputElement;
        if (firstInput) {
          // Use requestAnimationFrame for better timing
          requestAnimationFrame(() => {
            firstInput.focus();
          });
        }
      }
    };

    focusFirstInput();
  }, [tab]);

  const handleAuthSuccess = () => {
    setIsLoading(true);
    
    // Show cinematic loading screen
    showToast({
      variant: 'success',
      title: 'Neural Link Established',
      message: 'Initializing secure connection...'
    });

    // Simulate 3-second cinematic loading, then navigate to chat
    setTimeout(() => {
      setIsLoading(false);
      navigate('/chat', { replace: true });
    }, 3000);
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Logging in with ${provider}`);
    // Simulate social login
    setTimeout(() => {
      handleAuthSuccess();
    }, 1000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      <CosmicBackground />
      
      {/* Loading overlay */}
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="text-center">
            <motion.div
              className="w-16 h-16 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full mb-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <h2 className="text-cyan-400 font-mono text-xl mb-2">INITIALIZING NEURAL LINK</h2>
            <p className="text-gray-400 font-mono text-sm">Establishing secure connection...</p>
          </div>
        </motion.div>
      )}

      {/* Auth Card */}
      <motion.div
        className="min-h-screen flex items-center justify-center px-6 py-8 sm:px-12 sm:py-12 relative"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 0.8, 
          ease: [0.17, 0.9, 0.2, 1],
          delay: 0.2 
        }}
      >
        <motion.div
          className="backdrop-blur-[26px] bg-white/[0.06] border border-cyan-400/70 rounded-3xl p-6 sm:p-8 relative overflow-hidden w-full max-w-md"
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
            {/* Logo/App Name */}
            <motion.div
              className="text-center mb-6 sm:mb-8"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                duration: 0.5, 
                ease: [0.17, 0.9, 0.2, 1],
                delay: 0 
              }}
            >
              <h1 className="text-2xl sm:text-3xl text-cyan-400 font-mono mb-2">NEURAL LINK</h1>
              <p className="text-gray-400 font-mono text-xs sm:text-sm">Advanced Authentication System</p>
            </motion.div>

            {/* Auth Tabs */}
            <motion.div
              className="mb-6"
              initial={{ y: -15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                duration: 0.5, 
                ease: [0.17, 0.9, 0.2, 1],
                delay: 0.08 
              }}
            >
              <Tabs value={tab} onValueChange={(value) => {
                setTab(value as AuthMode);
                sessionStorage.setItem('auth.tab', value);
              }} className="w-full">
                <TabsList className="relative backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-2xl p-1 w-full">
                  {/* Background slider */}
                  <motion.div
                    className="absolute top-1 bottom-1 bg-gradient-to-r from-cyan-400/20 to-cyan-400/30 border border-cyan-400/40 rounded-xl"
                    initial={false}
                    animate={{
                      left: tab === 'login' ? '4px' : '50%',
                      right: tab === 'login' ? '50%' : '4px',
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30
                    }}
                  />
                  
                  <TabsTrigger 
                    value="login" 
                    asChild
                    className="flex-1 py-3 px-4 text-sm font-mono transition-colors duration-200 rounded-xl data-[state=active]:text-cyan-300 data-[state=inactive]:text-gray-400 hover:text-gray-300 relative z-10"
                  >
                    <button type="button">LOGIN</button>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="register" 
                    asChild
                    className="flex-1 py-3 px-4 text-sm font-mono transition-colors duration-200 rounded-xl data-[state=active]:text-cyan-300 data-[state=inactive]:text-gray-400 hover:text-gray-300 relative z-10"
                  >
                    <button type="button">REGISTER</button>
                  </TabsTrigger>
                  
                  {/* Glow effect */}
                  <div className="absolute -inset-px bg-gradient-to-r from-cyan-400/10 via-transparent to-cyan-400/10 rounded-2xl blur-sm" />
                </TabsList>

                {/* Form Content */}
                <TabsContent value="login" className="mt-6">
                  <div ref={loginFormRef}>
                    <LoginForm onSuccess={handleAuthSuccess} />
                  </div>
                </TabsContent>
                <TabsContent value="register" className="mt-6">
                  <div ref={registerFormRef}>
                    <RegisterForm onSuccess={handleAuthSuccess} />
                  </div>
                </TabsContent>
              </Tabs>
            </motion.div>

            {/* Social Login */}
            <motion.div
              className="space-y-3"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                duration: 0.5, 
                ease: [0.17, 0.9, 0.2, 1],
                delay: 0.38 
              }}
            >
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-cyan-400/20"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-black px-4 text-gray-400 font-mono">
                    {tab === 'login' ? 'OR CONNECT VIA' : 'OR REGISTER VIA'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <SocialButton
                  provider="google"
                  onClick={() => handleSocialLogin('google')}
                  delay={0.38}
                />
                <SocialButton
                  provider="apple"
                  onClick={() => handleSocialLogin('apple')}
                  delay={0.42}
                />
                <SocialButton
                  provider="microsoft"
                  onClick={() => handleSocialLogin('microsoft')}
                  delay={0.46}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Toast System */}
      <Toast />
    </div>
  );
}
