import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../types';

interface HomeProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBuyModal?: () => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  useEffect(() => {
    document.body.classList.add('home-page');
    return () => {
      document.body.classList.remove('home-page');
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto px-4 py-6 md:py-8 space-y-6"
    >
      {/* Bottom Grid: 3 Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.00, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8, scale: 1.02 }}
          className="rounded-2xl border border-[#FF0000]/60 shadow-[0_0_25px_rgba(255,0,0,0.3)] hover:shadow-[0_0_35px_rgba(255,0,0,0.55)] bg-[#080507]/10 p-6 md:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#FF0000]/60 bg-gradient-to-br from-black to-[#1a0508] p-1 shadow-[0_0_15px_rgba(255,0,0,0.35)] shrink-0">
                <img src="/ios-phone.webp" alt="iOS Sensi" className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
              </div>
              <span className="bg-[#FF0000]/15 text-[#FF1122] border border-[#FF0000]/60 text-[11px] font-black uppercase px-3.5 py-1.5 rounded-full tracking-wider shadow-[0_0_12px_rgba(255,0,0,0.3)]">
                ₹499 <span className="line-through opacity-60 ml-1">₹1000</span>
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-white uppercase mb-2 tracking-tight">
              iOS <span className="text-[#FF0000] drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]">SENSI</span>
            </h3>
            <p className="text-secondary-text text-sm font-medium mb-8 leading-relaxed">
              Custom headshot-focused sensitivity. All iPhone models supported. Smooth touch, better gameplay.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/ios')}
            className="w-full py-3.5 px-4 rounded-full font-bold text-sm text-white bg-red-950/40 hover:bg-red-900/60 border border-red-500/70 hover:border-red-400 flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(255,26,42,0.25)] hover:shadow-[0_0_25px_rgba(255,26,42,0.5)] cursor-pointer active:scale-98"
          >
            <span>View Details</span>
            <ArrowRight size={16} />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8, scale: 1.02 }}
          className="rounded-2xl border border-[#18B8FF]/60 shadow-[0_0_25px_rgba(24,184,255,0.25)] hover:shadow-[0_0_35px_rgba(24,184,255,0.5)] bg-[#080507]/10 p-6 md:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#18B8FF]/60 bg-gradient-to-br from-black to-[#06182a] p-1 shadow-[0_0_15px_rgba(24,184,255,0.35)] shrink-0">
                <img src="/android-phone.webp" alt="Android Sensi" className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
              </div>
              <span className="bg-[#18B8FF]/15 text-[#18B8FF] border border-[#18B8FF]/60 text-[11px] font-black uppercase px-3.5 py-1.5 rounded-full tracking-wider shadow-[0_0_12px_rgba(24,184,255,0.3)]">
                ₹399 <span className="line-through opacity-60 ml-1">₹1000</span>
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-white uppercase mb-2 tracking-tight">
              Android <span className="text-[#18B8FF] drop-shadow-[0_0_15px_rgba(24,184,255,0.8)]">SENSI</span>
            </h3>
            <p className="text-secondary-text text-sm font-medium mb-8 leading-relaxed">
              Custom headshot-focused sensitivity. All Android brands supported, including Realme, Vivo &amp; more.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/android')}
            className="w-full py-3.5 px-4 rounded-full font-bold text-sm text-white bg-sky-950/40 hover:bg-sky-900/60 border border-[#18B8FF]/70 hover:border-[#18B8FF] flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(24,184,255,0.25)] hover:shadow-[0_0_25px_rgba(24,184,255,0.5)] cursor-pointer active:scale-98"
          >
            <span>View Details</span>
            <ArrowRight size={16} />
          </button>
        </motion.div>

        {/* Card 2: FREE SENSI */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8, scale: 1.02 }}
          className="rounded-2xl border border-purple-600/60 shadow-[0_0_25px_rgba(168,85,247,0.25)] hover:shadow-[0_0_35px_rgba(168,85,247,0.45)] bg-[#07050A]/10 p-6 md:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border border-purple-500/50 bg-black p-0.5 shadow-[0_0_15px_rgba(168,85,247,0.3)] shrink-0">
                <img
                  src="/free-cover-v2.jpg"
                  alt="Free Sensi"
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="bg-purple-950/60 text-purple-300 border border-purple-500/50 text-[11px] font-black uppercase px-3.5 py-1.5 rounded-full tracking-wider shadow-[0_0_10px_rgba(168,85,247,0.2)]">
                FREE ACCESS
              </span>
            </div>

            <h3 className="text-2xl md:text-3xl font-black text-white uppercase mb-2 tracking-tight">
              FREE{' '}
              <span className="text-[#9333EA] drop-shadow-[0_0_12px_rgba(147,51,234,0.7)]">
                SENSI
              </span>
            </h3>

            <p className="text-secondary-text text-sm font-medium mb-8 leading-relaxed">
              Free basic sensitivity setup with instant access for all devices.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/free')}
            className="w-full py-3.5 px-4 rounded-full font-bold text-sm text-white bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/70 hover:border-purple-400 flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.25)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] cursor-pointer active:scale-98"
          >
            <span>View Details</span>
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};
