import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, User as UserIcon } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (name: string) => void;
}

export default function LoginModal({ isOpen, onClose, onLogin }: LoginModalProps) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name === 'DJOUMOI' && password === '1212') {
      onLogin(name);
      onClose();
    } else {
      setError('Identifiants incorrects. Indice: DJOUMOI / 1212');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md glass-panel rounded-[20px] p-10 shadow-[0_0_50px_rgba(212,175,55,0.1)]"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-text-dim hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-10">
              <h2 className="text-3xl font-display font-bold text-gold uppercase tracking-[2px]">Accès Membre</h2>
              <p className="text-text-dim mt-2 text-sm uppercase tracking-[1px]">Identifiez-vous</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[11px] uppercase tracking-[2px] text-text-dim mb-2">Nom</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={16} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/[0.02] border border-glass-border rounded-[4px] py-4 pl-12 pr-4 text-white focus:border-gold/50 outline-none transition-all text-sm"
                    placeholder="VOTRE NOM"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[2px] text-text-dim mb-2">Mot de passe</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={16} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/[0.02] border border-glass-border rounded-[4px] py-4 pl-12 pr-4 text-white focus:border-gold/50 outline-none transition-all text-sm"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              {error && (
                <p className="text-red-500 text-[12px] text-center font-medium uppercase tracking-[1px]">{error}</p>
              )}

              <button
                type="submit"
                className="w-full py-5 rounded-[4px] gold-gradient text-black font-black text-[14px] uppercase tracking-[2px] transition-all"
              >
                Se connecter
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
