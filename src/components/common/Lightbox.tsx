import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { GalleryItem } from '../../types';

interface LightboxProps {
  items: GalleryItem[];
  selectedIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({
  items,
  selectedIndex,
  onClose,
  onNavigate
}: LightboxProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setIsZoomed(false);
  }, [selectedIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((selectedIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((selectedIndex - 1 + items.length) % items.length);
    };

    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, items.length, onClose, onNavigate]);

  if (selectedIndex === null) return null;

  const currentItem = items[selectedIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[99990] flex flex-col justify-between bg-[var(--lightbox-bg)] backdrop-blur-xl p-3 sm:p-4 md:p-8 select-none"
        onClick={onClose}
      >
        {/* Top bar with count & controls */}
        <div
          className="flex items-center justify-between z-20 w-full max-w-7xl mx-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3 sm:gap-4 text-xs tracking-[0.2em] text-[var(--text-mono-muted)]">
            <span className="font-mono tabular-nums text-[var(--text-primary-alt)]">
              {(selectedIndex + 1).toString().padStart(2, '0')}
            </span>
            <span>/</span>
            <span className="font-mono tabular-nums">
              {items.length.toString().padStart(2, '0')}
            </span>
            <span className="hidden sm:inline text-[var(--accent-gold-bright)]">·</span>
            <span className="hidden sm:inline uppercase text-[var(--accent-gold-bright)] tracking-[0.25em]">
              {currentItem.categoryLabel}
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsZoomed(!isZoomed)}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-[var(--bg-surface)]/85 border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-gold-bright)] hover:border-[var(--accent-gold-bright)]/40 transition-colors cursor-pointer"
              title={isZoomed ? 'Zoom Out' : 'Zoom In'}
              aria-label={isZoomed ? 'Zoom Out' : 'Zoom In'}
            >
              {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-[var(--bg-surface)]/85 border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-gold-bright)] hover:border-[var(--accent-gold-bright)]/40 transition-colors cursor-pointer"
              title="Close (Esc)"
              aria-label="Close gallery lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Center Main Media */}
        <div
          className="relative flex-1 flex items-center justify-center my-3 sm:my-4 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Navigation Arrows */}
          <button
            type="button"
            onClick={() => onNavigate((selectedIndex - 1 + items.length) % items.length)}
            className="absolute left-1 sm:left-2 md:left-6 z-20 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-[var(--bg-surface)]/85 border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-gold-bright)] hover:border-[var(--accent-gold-bright)]/50 transition-all hover:scale-105 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: isZoomed ? 1.25 : 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className={`relative max-w-5xl max-h-[70vh] sm:max-h-[75vh] ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
            onClick={() => setIsZoomed(!isZoomed)}
          >
            <img
              src={currentItem.imageUrl}
              alt={currentItem.title}
              referrerPolicy="no-referrer"
              decoding="async"
              className="w-full h-full object-contain rounded-sm shadow-2xl border border-[var(--border-subtle)]"
            />
          </motion.div>

          <button
            type="button"
            onClick={() => onNavigate((selectedIndex + 1) % items.length)}
            className="absolute right-1 sm:right-2 md:right-6 z-20 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-[var(--bg-surface)]/85 border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-gold-bright)] hover:border-[var(--accent-gold-bright)]/50 transition-all hover:scale-105 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom Details Panel */}
        <div
          className="z-20 w-full max-w-3xl mx-auto text-center px-3 sm:px-4 py-2"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="font-serif-luxury text-lg sm:text-2xl font-light text-[var(--text-primary-alt)] mb-1">
            {currentItem.title}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-mono-muted)] font-light leading-relaxed max-w-xl mx-auto">
            {currentItem.description}
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
