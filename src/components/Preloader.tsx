import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_CONFIG } from '../data/siteConfig';

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 780);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B1220] text-white"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <img
              src={SITE_CONFIG.crestUrl}
              alt=""
              width={64}
              height={64}
              className="h-16 w-16 object-contain drop-shadow-[0_8px_24px_rgba(30,91,255,0.45)]"
            />
            <div className="text-center">
              <div className="font-display text-xl font-extrabold tracking-[0.18em] text-white">
                PUSHPA HAND TOOLS
              </div>
              <div className="mt-1 text-xs font-medium tracking-widest text-slate-400">
                FORGED IN JALANDHAR · EST. 1990
              </div>
            </div>
            <div className="mt-2 h-1 w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#1E5BFF] via-[#60A5FA] to-[#FF6B1A]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
