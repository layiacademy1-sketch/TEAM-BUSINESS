import { motion } from 'motion/react';
import { TrendingUp, Users, Award } from 'lucide-react';

export default function Hero() {
  const handleJoinClick = () => {
    const message = encodeURIComponent("Bonjour, j’aimerais rejoindre la Team Business");
    window.open(`https://wa.me/33757828250?text=${message}`, '_blank');
  };

  return (
    <section className="relative pt-[100px] md:pt-[120px] pb-12 md:pb-20 overflow-hidden min-h-[calc(100vh-80px)] md:min-h-[calc(100vh-120px)] flex flex-col justify-center">
      {/* Background Decoration */}
      <div className="absolute top-[-100px] md:top-[-200px] right-[-50px] md:right-[-100px] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none -z-10" />

      <div className="max-w-full mx-auto px-4 md:px-[60px] flex flex-col items-center text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-[800px] flex flex-col items-center"
        >
          <h1 className="text-[42px] sm:text-[54px] md:text-[64px] font-display italic leading-[1.1] mb-6">
            REJOINDRE <br />
            <span className="block text-gold not-italic font-light text-[52px] sm:text-[70px] md:text-[82px] tracking-tight">TEAM BUSINESS</span>
          </h1>
          
          <p className="text-[16px] md:text-[18px] leading-[1.6] text-text-dim mb-10 max-w-[600px]">
            Éveillez le leader en vous. Notre mission est simple : transformer votre ambition en succès tangible grâce à des méthodes testées et une communauté d'élite.
          </p>

          <div className="mb-10 flex flex-col items-center">
            <p className="text-[11px] uppercase tracking-[2px] text-gold mb-1 font-bold">Offre Annuelle Exclusive</p>
            <div className="flex items-baseline gap-2">
              <span className="text-[32px] md:text-[40px] font-bold">49,99€</span>
              <span className="text-[16px] text-text-dim uppercase tracking-widest">/ an</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleJoinClick}
            className="px-8 py-4 rounded-[8px] gold-gradient text-black font-black text-[14px] uppercase tracking-[2px] transition-all shadow-[0_10px_30px_rgba(212,175,55,0.15)]"
          >
            Nous rejoindre
          </motion.button>

          {/* Proof Carousel */}
          <div className="mt-16 overflow-hidden relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
            <motion.div 
              className="flex gap-4 px-4 w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ 
                duration: 30, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {[
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b0349c7833-img-0011.jpg",
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b02f541a70-img-0007.jpg",
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b0339d43f6-img-0010.jpg",
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b0349c7833-img-0011.jpg",
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b02f541a70-img-0007.jpg",
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b0339d43f6-img-0010.jpg"
              ].map((src, idx) => (
                <div key={idx} className="flex-shrink-0 w-[240px] h-[420px] md:w-[320px] md:h-[580px] rounded-2xl overflow-hidden border border-gold/20 shadow-2xl">
                  <img 
                    src={src} 
                    alt={`Preuve ${idx + 1}`} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {[
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b0349c7833-img-0011.jpg",
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b02f541a70-img-0007.jpg",
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b0339d43f6-img-0010.jpg",
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b0349c7833-img-0011.jpg",
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b02f541a70-img-0007.jpg",
                "https://image.noelshack.com/fichiers/2026/16/3/1776254341-665b0339d43f6-img-0010.jpg"
              ].map((src, idx) => (
                <div key={`dup-${idx}`} className="flex-shrink-0 w-[240px] h-[420px] md:w-[320px] md:h-[580px] rounded-2xl overflow-hidden border border-gold/20 shadow-2xl">
                  <img 
                    src={src} 
                    alt={`Preuve ${idx + 1}`} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Features - Mobile optimized grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 mt-20 md:mt-24">
          {[
            { icon: TrendingUp, title: "Croissance", desc: "Des méthodes testées et validées pour scaler vos revenus." },
            { icon: Users, title: "Communauté", desc: "Rejoignez un réseau d'entrepreneurs motivés et ambitieux." },
            { icon: Award, title: "Expertise", desc: "Apprenez auprès de ceux qui ont déjà réussi sur le terrain." }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="p-6 md:p-8 rounded-[16px] bg-white/[0.03] border border-white/[0.05] border-l-[4px] border-l-gold transition-all hover:bg-white/[0.05]"
            >
              <h3 className="text-[13px] md:text-[14px] uppercase tracking-[1.5px] text-gold mb-3 font-bold">{feature.title}</h3>
              <p className="text-text-dim leading-relaxed text-[13px] md:text-[14px]">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
