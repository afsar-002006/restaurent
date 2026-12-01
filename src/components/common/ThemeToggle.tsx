import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  showLabel?: boolean;
  compact?: boolean;
  className?: string;
}

export default function ThemeToggle({ showLabel = false, compact = false, className = '' }: ThemeToggleProps) {
  const { isLight, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={isLight ? 'Switch to Midnight Dark theme' : 'Switch to Ivory Light theme'}
      title={isLight ? 'Switch to Midnight Dark' : 'Switch to Ivory Light'}
      onClick={toggleTheme}
      className={`group inline-flex items-center justify-center gap-2.5 min-w-[44px] min-h-[44px] cursor-pointer select-none ${className}`}
    >
      <div
        className={`relative rounded-full p-1 border transition-all duration-500 flex items-center ${
          compact ? 'w-11 h-6' : 'w-14 h-7'
        } ${
          isLight
            ? 'bg-[#EFE6D5] border-[#A6823F]/45 shadow-inner'
            : 'bg-[#1A1A1A] border-[#C6A66B]/35 shadow-inner'
        } group-hover:border-[var(--accent-gold)] group-hover:shadow-[0_0_14px_rgba(198,166,107,0.3)]`}
      >
        {/* Background track icons */}
        <div className="w-full flex items-center justify-between px-1 pointer-events-none">
          <Moon
            className={`w-3 h-3 transition-opacity duration-300 ${
              isLight ? 'opacity-45 text-[#786C5E]' : 'opacity-0'
            }`}
          />
          <Sun
            className={`w-3 h-3 transition-opacity duration-300 ${
              isLight ? 'opacity-0' : 'opacity-45 text-[#C6A66B]'
            }`}
          />
        </div>

        {/* Spring-animated sliding champagne thumb */}
        <motion.span
          animate={{ x: isLight ? (compact ? 20 : 26) : 0 }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          className={`absolute left-1 rounded-full bg-gradient-to-br from-[#E0C798] via-[#C6A66B] to-[#9E7D43] text-[#111111] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.28)] ${
            compact ? 'w-4 h-4' : 'w-5 h-5'
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isLight ? (
              <motion.span
                key="sun"
                initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="flex items-center justify-center"
              >
                <Sun className={`${compact ? 'w-2.5 h-2.5' : 'w-3 h-3'} stroke-[2.2]`} />
              </motion.span>
            ) : (
              <motion.span
                key="moon"
                initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="flex items-center justify-center"
              >
                <Moon className={`${compact ? 'w-2.5 h-2.5' : 'w-3 h-3'} stroke-[2.2]`} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
      </div>

      {showLabel && (
        <span className="text-xs font-sans uppercase tracking-[0.18em] text-[var(--text-secondary)] group-hover:text-[var(--accent-gold-text)] transition-colors">
          {isLight ? 'Ivory Light' : 'Midnight Dark'}
        </span>
      )}
    </button>
  );
}
