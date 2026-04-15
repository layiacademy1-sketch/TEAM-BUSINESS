import { motion } from 'motion/react';
import { Wallet, History, GraduationCap, Calendar, ArrowUpRight, TrendingUp } from 'lucide-react';
import { Gain, Event } from '../types';

const MOCK_GAINS: Gain[] = [
  { id: '1', amount: 1250.50, date: '2024-03-15', description: 'Commission Vente Programme' },
  { id: '2', amount: 850.00, date: '2024-03-10', description: 'Bonus Parrainage' },
  { id: '3', amount: 2100.00, date: '2024-03-05', description: 'Vente Coaching Privé' },
];

const MOCK_EVENTS: Event[] = [
  { id: '1', title: 'Masterclass: Scaling E-commerce', date: '20 Mai 2024', location: 'Zoom Live', type: 'Live' },
  { id: '2', title: 'Meetup Entrepreneurs Paris', date: '12 Juin 2024', location: 'Hôtel Ritz, Paris', type: 'Meetup' },
  { id: '3', title: 'Formation: Psychologie de Vente', date: '05 Juillet 2024', location: 'Espace Membre', type: 'Formation' },
];

export default function Dashboard() {
  const totalEarned = MOCK_GAINS.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="pt-[90px] md:pt-[120px] pb-20 px-4 md:px-[60px] max-w-[1440px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 md:mb-12"
      >
        <h1 className="text-3xl md:text-5xl font-display font-bold mb-2">Espace Membre</h1>
        <p className="text-text-dim text-sm md:text-base">Bienvenue dans votre interface premium.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
        {/* Main Stats and History */}
        <div className="lg:col-span-8 space-y-6 md:space-y-10">
          {/* Total Earned */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 md:p-10 rounded-[24px] glass-panel relative overflow-hidden group"
          >
            <div className="relative z-10">
              <div className="text-[10px] md:text-[11px] uppercase tracking-[2px] text-text-dim mb-4">Total Gagné</div>
              <div className="flex items-baseline gap-3 md:gap-4">
                <span className="text-4xl md:text-7xl font-display font-bold text-gold-light">
                  {totalEarned.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
                </span>
                <span className="text-green-500 flex items-center gap-1 font-bold text-xs md:text-sm">
                  <ArrowUpRight size={14} />
                  +12.5%
                </span>
              </div>
              
              <div className="mt-8 md:mt-10 h-[3px] w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '75%' }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full gold-gradient"
                />
              </div>
            </div>
          </motion.div>

          {/* History */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 md:p-10 rounded-[24px] glass-panel"
          >
            <div className="text-[12px] md:text-[14px] text-gold uppercase tracking-[1.5px] border-b border-white/5 pb-4 mb-6 font-bold">
              Historique des gains
            </div>
            
            <div className="space-y-1">
              {MOCK_GAINS.map((gain) => (
                <div key={gain.id} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] px-2 rounded-lg transition-colors">
                  <div className="text-[13px] md:text-[14px] font-medium text-white">{gain.description}</div>
                  <span className="text-[13px] md:text-[14px] font-bold text-green-500">+{gain.amount}€</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-6 md:space-y-10">
          {/* Next Training */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 md:p-8 rounded-[16px] gold-gradient text-black shadow-[0_10px_30px_rgba(212,175,55,0.2)]"
          >
            <div className="text-[10px] font-black uppercase tracking-[2px] mb-4 opacity-70">Prochaine Formation</div>
            <h3 className="text-[18px] md:text-[20px] font-display font-bold mb-2 leading-tight">
              Maîtriser le Growth Hacking 2024
            </h3>
            <p className="text-[12px] md:text-[13px] font-medium opacity-80">
              Apprenez les techniques secrètes pour scaler vos revenus.
            </p>
          </motion.div>

          {/* Events */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 md:p-8 rounded-[24px] glass-panel"
          >
            <div className="text-[10px] md:text-[11px] uppercase tracking-[2px] text-text-dim mb-6">Events</div>
            
            <div className="space-y-6">
              {MOCK_EVENTS.map((event) => (
                <div key={event.id} className="flex gap-4 items-center group cursor-pointer">
                  <div className="bg-white/5 p-3 rounded-[12px] text-center min-w-[50px] border border-white/5 group-hover:border-gold/30 transition-all">
                    <small className="block text-[8px] md:text-[9px] uppercase font-bold text-gold opacity-70">
                      {event.date.split(' ')[1].substring(0, 3).toUpperCase()}
                    </small>
                    <span className="block text-[14px] md:text-[16px] font-bold text-white">
                      {event.date.split(' ')[0]}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h5 className="text-[13px] md:text-[14px] font-bold text-white group-hover:text-gold transition-colors">{event.title}</h5>
                    <p className="text-[10px] md:text-[11px] text-text-dim mt-1">{event.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
