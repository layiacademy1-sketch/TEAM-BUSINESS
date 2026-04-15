import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LoginModal from './components/LoginModal';
import Dashboard from './components/Dashboard';
import { User } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    // Simulate checking local storage for session
    const savedUser = localStorage.getItem('team_business_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsAuthReady(true);
  }, []);

  const handleLogin = (name: string) => {
    const newUser = { name, isLoggedIn: true };
    setUser(newUser);
    localStorage.setItem('team_business_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('team_business_user');
  };

  if (!isAuthReady) return null;

  return (
    <div className="min-h-screen bg-black text-white selection:bg-gold/30 selection:text-gold flex flex-col">
      <Navbar 
        user={user} 
        onLoginClick={() => setIsLoginModalOpen(true)} 
        onLogout={handleLogout}
      />
      
      <main className="flex-grow flex flex-col relative overflow-hidden">
        {/* Global App Glow */}
        <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[120px] rounded-full pointer-events-none -z-10" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[120px] rounded-full pointer-events-none -z-10" />

        <AnimatePresence mode="wait">
          {user ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex-grow"
            >
              <Dashboard />
            </motion.div>
          ) : (
            <motion.div
              key="hero"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex-grow"
            >
              <Hero />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLogin={handleLogin}
      />

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 bg-black mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[10px] text-gray-600 tracking-[3px] uppercase">
            © 2024 TEAM BUSINESS — EXCELLENCE & RÉUSSITE
          </p>
        </div>
      </footer>
    </div>
  );
}
