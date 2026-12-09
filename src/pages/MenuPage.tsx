import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Flame, X, ChevronRight } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurantData';
import { MenuItem, CuisineCategory } from '../types';
import VegNonVegIndicator from '../components/common/VegNonVegIndicator';

export default function MenuPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategoryParam = searchParams.get('category');
  const validInitialCategory = MENU_CATEGORIES.some((c) => c.id === initialCategoryParam)
    ? (initialCategoryParam as CuisineCategory | 'all')
    : 'all';

  const [selectedCategory, setSelectedCategory] = useState<CuisineCategory | 'all'>(validInitialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg'>('all');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && MENU_CATEGORIES.some((c) => c.id === param)) {
      setSelectedCategory(param as CuisineCategory | 'all');
    }
  }, [searchParams]);

  const handleCategoryChange = (catId: CuisineCategory | 'all') => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: catId }, { replace: true });
    }
  };

  // Filter dishes by category, search query, and dietary selection
  const filteredDishes = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;

      const matchesDietary =
        dietaryFilter === 'all' ||
        (dietaryFilter === 'veg' && item.isVeg) ||
        (dietaryFilter === 'non-veg' && !item.isVeg);

      const matchesSearch =
        searchQuery.trim() === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.regionalName && item.regionalName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesDietary && matchesSearch;
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  const activeCategoryMeta = MENU_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] pt-24 sm:pt-28 pb-16 sm:pb-20 theme-transition">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 mb-6 sm:mb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-3 max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="h-[1px] w-6 sm:w-8 bg-[var(--accent-gold)]/50" />
            <span className="text-xs uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury">
              Haute Multi-Cuisine Atelier
            </span>
            <div className="h-[1px] w-6 sm:w-8 bg-[var(--accent-gold)]/50" />
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[var(--text-primary)] tracking-wide">
            The Grand Pavilion Repertoire
          </h1>

          <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed max-w-xl mx-auto">
            Ten authentic culinary traditions prepared by specialist chefs in Teynampet, Chennai.
          </p>

          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={() => navigate('/order')}
              className="min-h-[44px] px-6 py-2.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-sans font-semibold tracking-[0.18em] uppercase transition-all cursor-pointer"
            >
              Build Your Banana Leaf &amp; Thali Feast
            </button>
          </div>
        </motion.div>
      </div>

      {/* Interactive Controls Bar: Search & Veg Filter */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 mb-8 sm:mb-10">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5 sm:gap-4 p-3.5 sm:p-4 rounded-sm bg-[var(--bg-surface-alt)] border border-[var(--border-gold)] shadow-sm theme-transition">
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)] pointer-events-none" />
            <input
              type="text"
              placeholder="Search dishes, ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[44px] pl-10 pr-14 py-2.5 bg-[var(--bg-input-alt)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:border-[var(--accent-gold)] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Dietary Filter Buttons: All, Veg Only, Non-Veg Only */}
          <div className="grid grid-cols-3 md:flex items-center gap-2 w-full md:w-auto">
            {[
              { id: 'all', label: 'All' },
              { id: 'veg', label: 'Pure Veg', isVeg: true },
              { id: 'non-veg', label: 'Non-Veg', isVeg: false }
            ].map((diet) => (
              <button
                type="button"
                key={diet.id}
                onClick={() => setDietaryFilter(diet.id as 'all' | 'veg' | 'non-veg')}
                className={`min-h-[44px] px-2.5 sm:px-4 py-2 text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap cursor-pointer border ${dietaryFilter === diet.id
                  ? 'bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] border-[var(--btn-gold-bg)] font-semibold shadow-sm'
                  : 'bg-[var(--bg-input-alt)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]/40'
                  }`}
              >
                {diet.isVeg !== undefined && (
                  <VegNonVegIndicator isVeg={diet.isVeg} size="sm" />
                )}
                <span>{diet.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 10 Category Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 mb-8 sm:mb-12">
        <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none border-b border-[var(--border-gold)]">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`min-h-[44px] px-4 py-2.5 text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em] font-sans transition-all duration-300 relative whitespace-nowrap cursor-pointer shrink-0 ${isActive
                  ? 'text-[var(--text-primary)] font-semibold bg-[var(--bg-surface-active)] border-b-2 border-[var(--accent-gold)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]'
                  }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Category Description Banner */}
        {activeCategoryMeta && (
          <motion.div
            key={activeCategoryMeta.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center pt-5 sm:pt-6 max-w-2xl mx-auto px-2"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent-gold-text)] font-display-luxury mb-1">
              {activeCategoryMeta.tagline}
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] italic font-serif">
              "{activeCategoryMeta.description}"
            </p>
          </motion.div>
        )}
      </div>

      {/* Dishes Count Indicator */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 mb-5 sm:mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs text-[var(--text-subtle)]">
        <span>Showing {filteredDishes.length} artisanal dishes</span>
        <span className="text-[var(--accent-gold-text)]">* Prices are in Indian Rupees (₹) exclusive of applicable taxes</span>
      </div>

      {/* Responsive Food Cards Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        {filteredDishes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            <AnimatePresence>
              {filteredDishes.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  role="button"
                  tabIndex={0}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ delay: 0.03 * (index % 6), duration: 0.35 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setSelectedDish(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedDish(item);
                    }
                  }}
                  className="group p-4 sm:p-6 rounded-sm bg-[var(--bg-surface)] border border-[var(--border-faint)] hover:border-[var(--accent-gold)]/50 hover:bg-[var(--bg-surface-hover)] transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-lg text-left"
                >
                  <div>
                    {/* Food Image with Tag Overlay */}
                    {item.image && (
                      <div className="relative aspect-[16/10] mb-4 sm:mb-5 overflow-hidden rounded-xs border border-[var(--border-subtle)]">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] via-transparent to-transparent opacity-60" />

                        {/* Clean tags */}
                        <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
                          {item.isChefsSpecial && (
                            <span className="bg-[var(--bg-primary)]/90 backdrop-blur-md px-2 py-0.5 text-[10px] uppercase font-mono tracking-wider text-[var(--accent-gold-text)] border border-[var(--border-gold)]">
                              Chef's Special
                            </span>
                          )}
                          {item.isPopular && (
                            <span className="bg-[var(--btn-brown-bg)]/90 backdrop-blur-md px-2 py-0.5 text-[10px] uppercase font-mono tracking-wider text-[var(--btn-brown-text)] border border-[var(--border-gold)]">
                              Popular
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Veg/Non-Veg & Cuisine Category */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <VegNonVegIndicator isVeg={item.isVeg} size="sm" />
                        <span className="text-[11px] uppercase font-sans tracking-wider text-[var(--accent-gold-text)] truncate">
                          {item.categoryLabel}
                        </span>
                      </div>

                      <div className="font-mono text-base font-semibold text-[var(--text-primary)] tabular-nums shrink-0">
                        {item.currency}{item.price}
                      </div>
                    </div>

                    {/* Dish Name */}
                    <h3 className="font-serif text-lg sm:text-xl font-normal text-[var(--text-primary)] group-hover:text-[var(--accent-gold-text)] transition-colors mb-1">
                      {item.name}
                    </h3>

                    {/* Regional / Script Name */}
                    {item.regionalName && (
                      <p className="font-serif text-xs italic text-[var(--text-muted)] mb-2">
                        {item.regionalName}
                      </p>
                    )}

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-light leading-relaxed mb-4 line-clamp-3">
                      {item.description}
                    </p>

                    {/* Ingredients Strip */}
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-subtle)] mb-4">
                      {item.ingredients.slice(0, 3).map((ing, i) => (
                        <span key={ing} className="flex items-center gap-1">
                          {i > 0 && <span>·</span>}
                          <span>{ing}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer: Spice level & Details CTA */}
                  <div className="pt-3 border-t border-[var(--border-faint)] min-h-[44px] flex items-center justify-between text-xs">
                    {item.spiceLevel ? (
                      <span className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                        <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{item.spiceLevel}</span>
                      </span>
                    ) : (
                      <span className="text-xs text-[var(--text-faint)]">Pavilion Recipe</span>
                    )}

                    <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold-text)] group-hover:text-[var(--text-primary)] transition-colors flex items-center gap-1">
                      View Dish <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-16 sm:py-20 bg-[var(--bg-surface)] border border-[var(--border-faint)] rounded-sm p-6 sm:p-8 space-y-4">
            <p className="text-lg font-serif text-[var(--text-primary)]">
              No dishes found matching your selection
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Try adjusting your search terms or selecting "All Cuisines".
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('all');
                setDietaryFilter('all');
              }}
              className="min-h-[44px] px-6 py-2.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Reservation Callout */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-sm bg-[var(--bg-surface)] border border-[var(--border-gold)] flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 text-center md:text-left shadow-lg theme-transition">
          <div className="space-y-1.5">
            <h4 className="font-serif text-xl sm:text-2xl text-[var(--text-primary)]">
              Craving a bespoke multi-cuisine tasting menu?
            </h4>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-light max-w-xl">
              Our culinary director custom-curates multi-course pairings for private salons and family gatherings.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/reservations')}
            className="w-full md:w-auto min-h-[48px] px-7 py-3.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] text-xs font-sans font-semibold tracking-[0.2em] uppercase hover:bg-[var(--btn-gold-hover)] transition-all cursor-pointer whitespace-nowrap"
          >
            Reserve Table at Pavilion
          </button>
        </div>
      </div>

      {/* Dish Detail Modal */}
      <AnimatePresence>
        {selectedDish && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--modal-backdrop)] backdrop-blur-md p-3 sm:p-6"
            onClick={() => setSelectedDish(null)}
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.3 }}
              className="bg-[var(--bg-surface)] border border-[var(--border-gold)] max-w-2xl w-full max-h-[90svh] overflow-y-auto rounded-sm shadow-2xl relative theme-transition"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                aria-label="Close dish details"
                onClick={() => setSelectedDish(null)}
                className="absolute top-3 right-3 z-20 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-[var(--bg-primary)]/90 text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] transition-colors border border-[var(--border-subtle)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image */}
              {selectedDish.image && (
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={selectedDish.image}
                    alt={selectedDish.name}
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] via-transparent to-transparent" />
                </div>
              )}

              {/* Modal Details */}
              <div className="p-5 sm:p-8">
                <div className="flex items-start sm:items-baseline justify-between gap-3 sm:gap-4 mb-2">
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <div className="mt-1 sm:mt-0">
                      <VegNonVegIndicator isVeg={selectedDish.isVeg} size="md" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl sm:text-3xl text-[var(--text-primary)]">
                        {selectedDish.name}
                      </h3>
                      {selectedDish.regionalName && (
                        <p className="font-serif text-xs sm:text-sm text-[var(--accent-gold-text)] italic mt-0.5">
                          {selectedDish.regionalName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="font-mono text-xl sm:text-2xl text-[var(--accent-gold-text)] font-semibold tabular-nums shrink-0">
                    {selectedDish.currency}{selectedDish.price}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 my-3 text-xs text-[var(--text-muted)]">
                  <span className="uppercase text-[var(--accent-gold-text)] tracking-wider">{selectedDish.categoryLabel} Cuisine</span>
                  {selectedDish.spiceLevel && (
                    <>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-amber-500" />
                        {selectedDish.spiceLevel} Spice
                      </span>
                    </>
                  )}
                </div>

                <p className="text-sm text-[var(--text-secondary)] font-light leading-relaxed mb-6">
                  {selectedDish.description}
                </p>

                <div className="space-y-4 mb-6 sm:mb-8">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold-text)] font-display-luxury block mb-2">
                      Key Ingredients & Spices
                    </span>
                    <div className="flex flex-wrap gap-2 text-xs text-[var(--text-primary)]">
                      {selectedDish.ingredients.map((ing) => (
                        <span key={ing} className="px-2.5 py-1 bg-[var(--bg-surface-active)] border border-[var(--border-faint)] rounded-xs">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 sm:gap-4 pt-4 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => setSelectedDish(null)}
                    className="min-h-[44px] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDish(null);
                      navigate('/reservations');
                    }}
                    className="min-h-[48px] px-6 py-2.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[var(--btn-gold-hover)] transition-colors cursor-pointer"
                  >
                    Reserve Table for This Dish
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
