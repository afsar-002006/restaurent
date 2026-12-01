import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Flame } from 'lucide-react';
import { MENU_ITEMS } from '../../data/restaurantData';
import VegNonVegIndicator from '../common/VegNonVegIndicator';

export default function SignatureDishesSection() {
  const navigate = useNavigate();
  // Filter signature items with valid images
  const signatureItems = MENU_ITEMS.filter((item) => (item.isSignature || item.isChefsSpecial) && item.image);
  const [activeDishId, setActiveDishId] = useState(signatureItems[0]?.id || 'ni-1');

  const activeDish = signatureItems.find((d) => d.id === activeDishId) || signatureItems[0];

  return (
    <section className="py-16 sm:py-24 md:py-36 bg-[var(--bg-primary)] border-t border-[var(--border-gold)] relative overflow-hidden theme-transition">
      {/* Background illumination */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#C6A66B]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-4 sm:gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2.5 sm:mb-3">
              <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury">
                Chef's Masterpieces
              </span>
              <div className="h-[1px] w-8 bg-[var(--accent-gold)]/40" />
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[var(--text-primary)] tracking-wide">
              Signature Multi-Cuisine Dishes
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="group inline-flex items-center gap-3 min-h-[44px] self-start md:self-auto text-xs tracking-[0.2em] uppercase text-[var(--accent-gold-text)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
          >
            <span>View Full 10-Cuisine Menu</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        {/* Interactive Signature Showcase Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Interactive Dish List */}
          <div className="lg:col-span-5 space-y-3">
            {signatureItems.map((dish) => {
              const isSelected = dish.id === activeDishId;
              return (
                <motion.button
                  type="button"
                  key={dish.id}
                  onClick={() => setActiveDishId(dish.id)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  className={`w-full text-left p-4 sm:p-6 min-h-[44px] rounded-sm cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? 'bg-[var(--bg-surface-active)] border-[var(--accent-gold)]/65 shadow-xl'
                      : 'bg-[var(--bg-surface)]/80 border-[var(--border-faint)] hover:border-[var(--accent-gold)]/35 hover:bg-[var(--bg-surface-hover)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <VegNonVegIndicator isVeg={dish.isVeg} size="sm" />
                      <span className="text-[11px] font-sans uppercase tracking-wider text-[var(--accent-gold-text)] truncate">
                        {dish.categoryLabel}
                      </span>
                    </div>
                    <span className="font-mono text-sm font-semibold text-[var(--text-primary)] shrink-0">
                      {dish.currency}{dish.price}
                    </span>
                  </div>

                  <h3 className={`font-serif text-lg sm:text-xl mb-1 transition-colors ${
                    isSelected ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                  }`}>
                    {dish.name}
                  </h3>

                  {dish.regionalName && (
                    <p className="text-xs text-[var(--text-muted)] font-serif italic mb-2">
                      {dish.regionalName}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-[var(--text-muted)]">
                    {dish.ingredients.slice(0, 3).map((ing) => (
                      <span key={ing}>· {ing}</span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Column: Immersive Spotlight Media & Taste Notes */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeDish && (
                <motion.div
                  key={activeDish.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="bg-[var(--bg-surface-alt)] border border-[var(--border-gold)] rounded-sm overflow-hidden shadow-2xl theme-transition"
                >
                  {/* Spotlight Image */}
                  <div className="relative aspect-[16/10] overflow-hidden group">
                    <img
                      src={activeDish.image}
                      alt={activeDish.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface-alt)] via-transparent to-transparent" />
                    
                    <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center gap-2">
                      <div className="bg-[var(--bg-primary)]/90 backdrop-blur-md px-2.5 sm:px-3 py-1 border border-[var(--border-gold)] text-[var(--accent-gold-text)] text-[10px] sm:text-[11px] tracking-wider uppercase font-mono">
                        {activeDish.categoryLabel} Signature
                      </div>
                      {activeDish.isPopular && (
                        <div className="bg-[var(--btn-brown-bg)]/90 backdrop-blur-md px-2.5 sm:px-3 py-1 border border-[var(--border-gold)] text-[var(--btn-brown-text)] text-[10px] sm:text-[11px] tracking-wider uppercase font-mono">
                          Patron Favorite
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Spotlight Content */}
                  <div className="p-5 sm:p-8">
                    <div className="flex items-start sm:items-baseline justify-between gap-3 sm:gap-4 mb-3">
                      <div className="flex items-start sm:items-center gap-3 min-w-0">
                        <div className="mt-1 sm:mt-0">
                          <VegNonVegIndicator isVeg={activeDish.isVeg} size="md" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-[var(--text-primary)]">
                            {activeDish.name}
                          </h3>
                          {activeDish.regionalName && (
                            <p className="text-xs text-[var(--accent-gold-text)] font-serif italic mt-0.5">
                              {activeDish.regionalName}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="font-mono text-xl sm:text-2xl text-[var(--accent-gold-text)] font-semibold">
                          {activeDish.currency}{activeDish.price}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] font-light leading-relaxed mb-5 sm:mb-6">
                      {activeDish.description}
                    </p>

                    {/* Ingredients Strip */}
                    <div className="p-3.5 sm:p-4 rounded-xs bg-[var(--bg-input-alt)] border border-[var(--border-faint)] mb-5 sm:mb-6">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold-text)] font-display-luxury block mb-2">
                        Authentic Provenance & Spices
                      </span>
                      <div className="flex flex-wrap gap-2 text-xs text-[var(--text-primary)]">
                        {activeDish.ingredients.map((ing) => (
                          <span key={ing} className="px-2.5 py-1 bg-[var(--bg-surface)] border border-[var(--border-faint)] rounded-xs">
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[var(--border-faint)]">
                      {activeDish.spiceLevel && (
                        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                          <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>Spice Level: <strong className="text-[var(--text-primary)] font-normal">{activeDish.spiceLevel}</strong></span>
                        </div>
                      )}
                      
                      <button
                        type="button"
                        onClick={() => navigate('/reservations')}
                        className="min-h-[44px] inline-flex items-center text-xs uppercase tracking-[0.18em] text-[var(--accent-gold-text)] hover:text-[var(--text-primary)] transition-colors underline underline-offset-4 cursor-pointer self-start sm:self-auto"
                      >
                        Reserve Table for This Dish
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
