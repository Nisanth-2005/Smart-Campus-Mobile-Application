import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SplashScreen from './components/SplashScreen';
import OnboardingFlow from './components/OnboardingFlow';
import AuthScreen from './components/AuthScreen';
import Dashboard from './components/Dashboard';
import EventManagement from './components/EventManagement';
import LostAndFound from './components/LostAndFound';
import CafeteriaQueue from './components/CafeteriaQueue';
import CampusNavigation from './components/CampusNavigation';
import ProfileSettings from './components/ProfileSettings';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [user, setUser] = useState(null);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Auto-advance from splash screen after 3 seconds
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('onboarding');
        setShowSplash(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentScreen('dashboard');
  };

  const navigateToScreen = (screen) => {
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'onboarding':
        return <OnboardingFlow onComplete={() => setCurrentScreen('auth')} />;
      case 'auth':
        return <AuthScreen onLogin={handleLogin} />;
      case 'dashboard':
        return <Dashboard user={user} onNavigate={navigateToScreen} />;
      case 'events':
        return <EventManagement onBack={() => setCurrentScreen('dashboard')} />;
      case 'lost-found':
        return <LostAndFound onBack={() => setCurrentScreen('dashboard')} />;
      case 'cafeteria':
        return <CafeteriaQueue onBack={() => setCurrentScreen('dashboard')} />;
      case 'navigation':
        return <CampusNavigation onBack={() => setCurrentScreen('dashboard')} />;
      case 'profile':
        return <ProfileSettings user={user} onBack={() => setCurrentScreen('dashboard')} />;
      default:
        return <Dashboard user={user} onNavigate={navigateToScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}