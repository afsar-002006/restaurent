import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'revealing' | 'complete'>('loading');
  const { isLight } = useTheme();

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setPhase('revealing');
          setTimeout(() => {
            setPhase('complete');
            setTimeout(onComplete, 600);
          }, 400);
          return 100;
        }
        // Organic easing speed
        const increment = Math.max(1, Math.floor((100 - prev) * 0.12));
        return prev + increment;
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'complete' && (
        <motion.div
          key="luxury-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.65, 0, 0.35, 1] } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[var(--bg-primary)] text-[var(--text-primary)] select-none"
        >
          {/* Subtle background radial glow */}
          <div
            className={`absolute inset-0 pointer-events-none ${
              isLight
                ? 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#C6A66B]/18 via-[#FAF6EE]/70 to-[#FAF6EE]'
                : 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#C6A66B]/10 via-[#111111]/70 to-[#111111]'
            }`}
          />

          {/* Central Monogram & Typography */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            {/* Animated Luxury Emblem */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-20 h-20 mb-8 flex items-center justify-center"
            >
              <div className="absolute inset-0 border border-[var(--accent-gold)]/45 rotate-45 transition-transform duration-1000" />
              <div className="absolute inset-1.5 border border-[var(--accent-gold)]/25 rotate-12" />
              <span className="font-display-luxury text-2xl tracking-[0.2em] text-[var(--accent-gold-text)]">A</span>
            </motion.div>

            {/* Restaurant Name */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-3xl md:text-5xl tracking-[0.22em] uppercase font-normal text-[var(--text-primary)] mb-2"
            >
              Aurelia
            </motion.h1>

            {/* Sub-label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-display-luxury text-[11px] tracking-[0.35em] text-[var(--accent-gold-text)] uppercase mb-10"
            >
              The Grand Pavilion · Chennai
            </motion.p>

            {/* Progress Container */}
            <div
              className={`w-56 h-[1px] relative overflow-hidden mb-4 ${
                isLight ? 'bg-[#38251C]/15' : 'bg-white/10'
              }`}
            >
              <motion.div
                className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-[#C6A66B] via-[#E0C798] to-[#C6A66B]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>

            {/* Micro Counter */}
            <motion.span
              className="text-[10px] tracking-[0.25em] text-[var(--text-mono-muted)] tabular-nums font-mono"
            >
              {progress.toString().padStart(3, '0')} %
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
