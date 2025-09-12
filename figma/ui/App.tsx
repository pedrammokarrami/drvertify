import React, { useState } from 'react';
import { CosmicBackground } from './components/CosmicBackground';
import { SuggestionsPanel } from './components/SuggestionsPanel';
import { ChatPanel } from './components/ChatPanel';
import { NotificationSystem } from './components/NotificationSystem';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { FloatingHudButtons } from './components/FloatingHudButtons';
import { ProfilePage } from './components/ProfilePage';
import { LoginScreen } from './components/LoginScreen';
type PageType = 'login' | 'chat' | 'profile';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('chat');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('login');
  };

  const navigateToProfile = () => setCurrentPage('profile');
  const navigateToChat = () => setCurrentPage('chat');

  return (
    <div className="h-screen w-screen overflow-hidden relative bg-black">
      {/* Cosmic background with animated stars and nebula */}
      <CosmicBackground />
      
      {currentPage === 'login' && (
        <LoginScreen onLogin={handleLogin} />
      )}
      
      {currentPage === 'chat' && isAuthenticated && (
        <>
          {/* Two equal-sized cards with fixed spacing - responsive centered layout */}
          <div className="h-screen flex flex-col justify-center items-center px-6 py-8 sm:px-8 sm:py-12 lg:px-12">
            <div className="w-full max-w-4xl flex flex-col gap-6 sm:gap-8 relative">
              {/* HUD Buttons positioned above top card */}
              <div className="flex justify-center mb-2 sm:mb-4">
                <FloatingHudButtons onProfileClick={navigateToProfile} />
              </div>
              
              {/* Top Card: Dynamic Content Area */}
              <div className="h-72 sm:h-80">
                <SuggestionsPanel />
              </div>
              
              {/* Bottom Card: Chat Panel */}
              <div className="h-72 sm:h-80">
                <ChatPanel />
              </div>
            </div>
          </div>
          
          {/* Solo Leveling style notification system */}
          <NotificationSystem />
          
          {/* Futuristic Analytics Panel */}
          <AnalyticsPanel />
        </>
      )}

      {currentPage === 'profile' && isAuthenticated && (
        <ProfilePage onBackToChat={navigateToChat} onLogout={handleLogout} />
      )}
    </div>
  );
}