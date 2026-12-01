import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import Lightbox from '../components/common/Lightbox';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    { id: 'all', label: 'All Visuals' },
    { id: 'food', label: 'Food Photography' },
    { id: 'interior', label: 'Restaurant Interior' },
    { id: 'kitchen', label: 'Chef & Kitchen' },
    { id: 'experience', label: 'Dining Experiences' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] pt-24 sm:pt-32 pb-20 sm:pb-24 theme-transition">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 mb-10 sm:mb-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-3.5 sm:space-y-4 max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="h-[1px] w-6 sm:w-8 bg-[var(--accent-gold)]/50" />
            <span className="text-xs uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury">
              Visual Archive · Chennai
            </span>
            <div className="h-[1px] w-6 sm:w-8 bg-[var(--accent-gold)]/50" />
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[var(--text-primary)] tracking-wide">
            The Pavilion Gallery
          </h1>

          <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed max-w-xl mx-auto">
            A photographic chronicle of our multi-cuisine gastronomy, architectural dining salons, live wok stations, and memorable patron celebrations.
          </p>
        </motion.div>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-10 sm:mb-16">
        <div className="flex items-center sm:justify-center gap-2 overflow-x-auto sm:flex-wrap border-b border-[var(--border-gold)] pb-3 sm:pb-4 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[44px] px-4 sm:px-5 py-2 text-xs uppercase tracking-[0.16em] sm:tracking-[0.18em] font-sans transition-all duration-300 relative cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[var(--text-primary)] font-semibold bg-[var(--bg-surface-active)] border-b-2 border-[var(--accent-gold)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Masonry Grid Display */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                role="button"
                tabIndex={0}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => setLightboxIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(index);
                  }
                }}
                className="group relative rounded-sm overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-faint)] hover:border-[var(--accent-gold)]/50 transition-all duration-500 cursor-pointer shadow-xl flex flex-col justify-between text-left"
              >
                {/* Image Container with Hover Zoom */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.94] group-hover:brightness-100"
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] via-transparent to-transparent opacity-75 group-hover:opacity-35 transition-opacity duration-300" />

                  {/* Corner Fullscreen Icon */}
                  <div className="absolute top-3 right-3 p-2.5 rounded-full bg-[var(--bg-primary)]/85 border border-[var(--border-subtle)] text-[var(--text-primary)] opacity-85 sm:opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <Maximize2 className="w-3.5 h-3.5 text-[var(--accent-gold-text)]" />
                  </div>

                  {/* Tag */}
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[var(--accent-gold-text)] bg-[var(--bg-primary)]/90 px-2.5 py-0.5 border border-[var(--border-gold)] font-mono">
                      {item.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Card Information */}
                <div className="p-4 sm:p-6">
                  <h3 className="font-serif text-lg sm:text-xl font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-gold-text)] transition-colors mb-1.5 sm:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] font-light leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        items={filteredItems}
        selectedIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
