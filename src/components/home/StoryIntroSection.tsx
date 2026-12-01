import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { RESTAURANT_INFO } from '../../data/restaurantData';

export default function StoryIntroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 sm:py-24 md:py-36 bg-[var(--bg-primary)] border-t border-[var(--border-gold)] overflow-hidden theme-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Luxury Gold Framing Mask */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative overflow-hidden rounded-sm border border-[var(--border-gold)] shadow-2xl group">
              <img
                src="/src/assets/images/chef_portrait_1796106433191.jpg"
                alt="Executive Chef & Culinary Directors"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[3/4] object-cover filter contrast-[1.05] group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-transparent to-transparent pointer-events-none" />

              {/* Caption Tag (kept high-contrast over photo scrim) */}
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 text-left">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#E0C798] font-display-luxury block mb-1">
                  Culinary Maestros
                </span>
                <p className="font-serif text-lg sm:text-xl text-[#F5F0E8]">
                  Masters of Heritage & Global Flames
                </p>
              </div>
            </div>

            {/* Offset Golden Accent Frame */}
            <div className="hidden sm:block absolute -bottom-4 -left-4 w-full h-full border border-[var(--border-gold)] -z-10 rounded-sm pointer-events-none" />
          </motion.div>

          {/* Right Column: Editorial Text & Chennai Heritage */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Section Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-3 sm:mb-4"
            >
              <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury">
                Chapter I · The Vision
              </span>
              <div className="h-[1px] w-8 bg-[var(--accent-gold)]/40" />
            </motion.div>

            {/* Headline */}
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-normal text-[var(--text-primary)] leading-tight mb-5 sm:mb-6 text-balance">
              Where Chennai’s discerning taste meets the world’s grand culinary tables.
            </h2>

            {/* Body */}
            <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed mb-7 sm:mb-8">
              <p>
                Situated on the prestigious avenue of Khader Nawaz Khan Road, Nungambakkam, Aurelia was established with a singular conviction: that a multi-cuisine restaurant should never compromise authenticity. Rather than offering a generalized menu, our pavilion houses four distinct master kitchens.
              </p>
              <p>
                From the fiery depth of coastal Chettinad pepper roasts and the slow-simmered royal handis of Awadh, to authentic Stefano Ferrara wood-fired Neapolitan pizzas and live Cantonese dim sum steamers, every dish honors its native geography.
              </p>
            </div>

            {/* CTA button */}
            <div className="mb-8 sm:mb-10">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 bg-[var(--btn-brown-bg)] text-[var(--btn-brown-text)] border border-[var(--border-gold)] hover:bg-[var(--btn-gold-bg)] hover:text-[var(--btn-gold-text)] transition-all text-xs font-sans uppercase tracking-[0.18em] font-medium cursor-pointer inline-flex items-center justify-center"
              >
                Read The Full Story & Chef Profiles
              </button>
            </div>

            {/* Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 pt-7 sm:pt-8 border-t border-[var(--border-subtle)]">
              {RESTAURANT_INFO.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                  className="space-y-1"
                >
                  <div className="font-serif text-2xl sm:text-3xl md:text-4xl text-[var(--accent-gold-text)] font-normal">
                    {stat.value}
                  </div>
                  <div className="text-xs font-sans tracking-[0.1em] uppercase text-[var(--text-primary)]">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
