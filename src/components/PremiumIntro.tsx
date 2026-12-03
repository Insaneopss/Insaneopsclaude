import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

// Short premium welcome that plays every time the site opens
export const PremiumIntro: React.FC = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setShow(false), reduce ? 600 : 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05050a]"
          exit={{ opacity: 0, scale: 1.06, filter: 'blur(8px)' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.h1
            initial={{ opacity: 0, letterSpacing: '0.7em', filter: 'blur(10px)' }}
            animate={{ opacity: 1, letterSpacing: '0.28em', filter: 'blur(0px)' }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-['Rajdhani'] text-4xl md:text-6xl font-bold text-white pl-[0.28em]"
          >
            INSANE SENSI
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.3, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 h-px w-48 md:w-72 bg-gradient-to-r from-transparent via-[#ff2a3c] to-transparent"
          />
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1 }}
            className="mt-4 text-xs md:text-sm tracking-[0.35em] text-[#a09bb3]"
          >
            PREMIUM SENSITIVITY
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
