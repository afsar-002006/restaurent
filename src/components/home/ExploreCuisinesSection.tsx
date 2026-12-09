import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

export default function ExploreCuisinesSection() {
  const navigate = useNavigate();
  const { shouldSimplifyHeavyEffects } = useDeviceCapabilities();

  const cuisineCards = [
    {
      id: 'south_indian',
      name: 'South Indian',
      specialty: 'Chettinad Pepper Prawns & Lacy Appams',
      heritage: 'Coastal Tamil & Malabar Terroir',
      image: '/src/assets/images/south_indian_seafood_feast_1796107242184.jpg'
    },
    {
      id: 'north_indian',
      name: 'North Indian',
      specialty: 'Awadhi Dum Biryani & 24hr Dal Bukhara',
      heritage: 'Royal Mughal & Lucknowi Handis',
      image: '/src/assets/images/chennai_royal_biryani_1796107244084.jpg'
    },
    {
      id: 'arabian',
      name: 'Arabian & Middle Eastern',
      specialty: 'Braised Lamb Shank Mandi & Truffle Hummus',
      heritage: 'Embers & Fragrant Levant Spices',
      image: '/src/assets/images/arabian_mandi_grill_1796107244569.jpg'
    },
    {
      id: 'italian',
      name: 'Artisanal Italian',
      specialty: 'Wood-Fired Truffle Pizza & Pappardelle',
      heritage: 'Stefano Ferrara Sourdough Ovens',
      image: '/src/assets/images/woodfired_truffle_pizza_1796107244112.jpg'
    },
    {
      id: 'chinese',
      name: 'Cantonese & Szechuan',
      specialty: 'Imperial Dim Sum & Wok-Hei Lobster',
      heritage: 'Steaming Baskets & Master Stocks',
      image: '/src/assets/images/dimsum_craft_basket_1796107245073.jpg'
    },
    {
      id: 'continental',
      name: 'Continental & Grill',
      specialty: 'Norwegian Salmon & Char-Grilled Steaks',
      heritage: 'French Classical Reductions',
      image: '/src/assets/images/hero_culinary_art_1796106431308.jpg'
    }
  ];

  const handleOpenCuisine = (cuisineId: string) => {
    navigate(`/menu?category=${cuisineId}`);
  };

  return (
    <section className="py-14 sm:py-20 bg-[var(--bg-secondary)] border-t border-[var(--border-gold)] relative overflow-hidden theme-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury">
                Culinary Spectrum
              </span>
              <div className="h-[1px] w-8 bg-[var(--accent-gold)]/40" />
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-normal text-[var(--text-primary)] tracking-wide">
              Explore Our Cuisines
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/order')}
              className="min-h-[44px] px-5 py-2 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-semibold tracking-[0.18em] uppercase transition-colors cursor-pointer"
            >
              Build Cultural Feast
            </button>
            <button
              type="button"
              onClick={() => navigate('/menu')}
              className="group inline-flex items-center gap-2 min-h-[44px] text-xs tracking-[0.2em] uppercase text-[var(--accent-gold-text)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
            >
              <span>View All 10 Cuisines</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* 6 Featured Cuisines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {cuisineCards.map((cuisine, index) => (
            <motion.div
              key={cuisine.id}
              role="button"
              tabIndex={0}
              initial={{ opacity: 0, y: shouldSimplifyHeavyEffects ? 12 : 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ delay: shouldSimplifyHeavyEffects ? 0 : 0.06 * index, duration: 0.45, ease: 'easeOut' }}
              whileHover={shouldSimplifyHeavyEffects ? undefined : { y: -4 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => handleOpenCuisine(cuisine.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenCuisine(cuisine.id);
                }
              }}
              aria-label={`Explore ${cuisine.name} dishes`}
              className="group relative rounded-sm overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-faint)] hover:border-[var(--accent-gold)]/50 active:border-[var(--accent-gold)] transition-all duration-300 cursor-pointer shadow-xl flex flex-col justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] theme-transition"
            >
              {/* Full-Width Media with Consistent Aspect Ratio */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={cuisine.image}
                  alt={cuisine.name}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] via-transparent to-transparent opacity-90" />

                <div className="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] bg-[var(--bg-primary)]/90 backdrop-blur-md px-2.5 py-1 text-[10px] sm:text-[11px] tracking-wider uppercase text-[var(--accent-gold-text)] border border-[var(--border-gold)] truncate">
                  {cuisine.heritage}
                </div>
              </div>

              {/* Text Body */}
              <div className="p-4 sm:p-6 pt-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[var(--text-primary)] group-hover:text-[var(--accent-gold-text)] transition-colors mb-1.5 sm:mb-2">
                    {cuisine.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                    {cuisine.specialty}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-faint)] min-h-[44px] flex items-center justify-between text-xs text-[var(--accent-gold-text)]">
                  <span className="uppercase tracking-[0.18em] text-xs font-medium group-hover:text-[var(--text-primary)] transition-colors">
                    Explore Dishes
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
