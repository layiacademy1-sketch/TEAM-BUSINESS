import { motion } from 'motion/react';
import { User as UserIcon, LogOut } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
}

export default function Navbar({ user, onLoginClick, onLogout }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-[60px]">
        <div className="flex justify-between items-center h-[70px] md:h-[100px]">
          <div className="flex items-center">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-lg md:text-2xl font-display font-bold tracking-[3px] md:tracking-[4px] uppercase text-gold"
            >
              TEAM BUSINESS
            </motion.span>
          </div>
          
          <div className="flex items-center gap-4 md:gap-6">
            {user ? (
              <div className="flex items-center gap-3 md:gap-4">
                <span className="text-[10px] md:text-sm font-medium text-text-dim hidden sm:block uppercase tracking-[1px]">
                  <span className="text-gold">{user.name}</span>
                </span>
                <button 
                  onClick={onLogout}
                  className="flex items-center gap-2 px-4 md:px-6 py-[8px] md:py-[10px] rounded-[6px] border border-gold/30 text-gold hover:bg-gold/10 transition-all text-[10px] md:text-[12px] font-semibold uppercase tracking-[1.5px]"
                >
                  <LogOut size={12} />
                  <span className="hidden xs:inline">Sortie</span>
                </button>
              </div>
            ) : (
              <button 
                onClick={onLoginClick}
                className="flex items-center gap-2 px-4 md:px-6 py-[8px] md:py-[10px] rounded-[6px] border border-gold text-gold font-semibold text-[10px] md:text-[12px] uppercase tracking-[1.5px] hover:bg-gold/10 transition-all"
              >
                <UserIcon size={12} />
                <span>Membre</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
