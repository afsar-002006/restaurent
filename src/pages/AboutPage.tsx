import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { Compass, HeartHandshake, Flame, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

export default function AboutPage() {
  const navigate = useNavigate();
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { isLight } = useTheme();
  const { isMobile, shouldSimplifyHeavyEffects } = useDeviceCapabilities();
  const disableParallax = isMobile || shouldSimplifyHeavyEffects;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ['start end', 'end start']
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  const hospitalityPillars = [
    {
      title: 'Four Dedicated Kitchen Brigades',
      desc: 'We never compromise with cross-cooking. Our tandoor masters, Cantonese wok chefs, Italian pizzaiolos, and South Indian spice specialists each command dedicated kitchen sections.',
      icon: Flame
    },
    {
      title: 'Uncompromised Terroir Sourcing',
      desc: 'Bay of Bengal seafood landed at dawn, Pollachi organic coconuts, Tellicherry black pepper, Kashmiri saffron, and imported Italian double-zero flour.',
      icon: Compass
    },
    {
      title: 'Warm Tamizh Hospitality',
      desc: 'Inspired by the ancient hospitality ethos of Tamil Nadu — "Virunthinar Potruthal" — every guest is welcomed as royalty with personalized intuitive care.',
      icon: HeartHandshake
    },
    {
      title: 'FSSAI & Global Safety Rigor',
      desc: 'State-of-the-art temperature-controlled storage, purified reverse-osmosis culinary water, and pristine hygiene adhering to international five-star standards.',
      icon: ShieldCheck
    }
  ];

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] pt-24 sm:pt-32 pb-20 sm:pb-24 theme-transition">
      
      {/* 1. Header & Chronicle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 mb-14 sm:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto space-y-3.5 sm:space-y-4"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="h-[1px] w-6 sm:w-8 bg-[var(--accent-gold)]/50" />
            <span className="text-xs uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury">
              Heritage & Craft
            </span>
            <div className="h-[1px] w-6 sm:w-8 bg-[var(--accent-gold)]/50" />
          </div>

          <h1 className="font-serif text-3xl sm:text-6xl md:text-7xl font-normal text-[var(--text-primary)] tracking-wide">
            The Story of Aurelia Pavilion
          </h1>

          <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed max-w-2xl mx-auto">
            A grand gastronomic monument on Khader Nawaz Khan Road, redefining what luxury multi-cuisine dining means for Chennai and the world.
          </p>
        </motion.div>
      </div>

      {/* 2. Restaurant Story Editorial Split */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 mb-16 sm:mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <span className="text-xs uppercase tracking-[0.22em] sm:tracking-[0.25em] text-[var(--accent-gold-text)] font-display-luxury block">
              Origin · Nungambakkam, Chennai
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-[var(--text-primary)] font-normal leading-snug">
              "We built a dining pavilion where each world cuisine is treated with reverence, not compromise."
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed">
              <p>
                Founded in Chennai by a consortium of hospitality visionaries and veteran master chefs, Aurelia was born out of a simple observation: Chennai's cosmopolitan families cherish diversity. An evening out often finds one guest desiring authentic Chettinad pepper seafood, another longing for an Awadhi dum biryani, while the younger generation seeks wood-fired sourdough truffle pizza or Cantonese dim sum.
              </p>
              <p>
                Instead of diluting flavors through a single multi-purpose kitchen, we designed Aurelia as an architectural pavilion of distinct culinary sanctuaries. Each cuisine is guided by a native master chef using authentic heirloom ovens, woks, and stone grinders.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative overflow-hidden rounded-sm border border-[var(--border-gold)] shadow-2xl">
              <img
                src="/src/assets/images/restaurant_chennai_interior_1796107244649.jpg"
                alt="Grand Pavilion Dining Room Chennai"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="hidden sm:block absolute -top-4 -right-4 w-full h-full border border-[var(--border-gold)] -z-10 rounded-sm pointer-events-none" />
          </div>

        </div>
      </div>

      {/* 3. Executive Chef & Master Specialists Spotlight Section */}
      <section className="py-16 sm:py-24 bg-[var(--bg-secondary)] border-y border-[var(--border-gold)] mb-16 sm:mb-28 theme-transition">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative rounded-sm overflow-hidden border border-[var(--border-gold)] shadow-2xl">
                <img
                  src="/src/assets/images/chef_portrait_1796106433191.jpg"
                  alt="Executive Chef & Culinary Directors"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[3/4] object-cover filter contrast-[1.05]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5 sm:space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury">
                  Culinary Leadership
                </span>
                <div className="h-[1px] w-8 bg-[var(--accent-gold)]/40" />
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl text-[var(--text-primary)] font-normal">
                Master Chefs of the Pavilion
              </h2>
              <p className="text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[var(--accent-gold-text)] font-display-luxury">
                A Guild of Master Craftsmen Across 4 Distinct Brigades
              </p>

              <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed">
                <p>
                  Our kitchens are orchestrated by seasoned culinary veterans who have led celebrated dining establishments across Lucknow, Dubai, Naples, and Singapore before making Chennai their home.
                </p>
                <p>
                  Every marinade, dashi broth, biryani dum seal, and pizza dough ferment is measured with surgical precision. Our master chefs ensure that the soul of each cuisine remains intact, creating an unforgettable sensory journey for every guest.
                </p>
              </div>

              {/* Accolades & Milestones */}
              <div className="pt-4 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <span className="text-[var(--accent-gold-text)] block font-mono">2022</span>
                  <span className="text-[var(--text-primary)]">Times Food Awards · Best Luxury Multi-Cuisine</span>
                </div>
                <div>
                  <span className="text-[var(--accent-gold-text)] block font-mono">2023</span>
                  <span className="text-[var(--text-primary)]">Condé Nast Traveller · Top 50 Tables in India</span>
                </div>
                <div>
                  <span className="text-[var(--accent-gold-text)] block font-mono">2024</span>
                  <span className="text-[var(--text-primary)]">Zomato Connoisseur Choice · Best Ambience</span>
                </div>
                <div>
                  <span className="text-[var(--accent-gold-text)] block font-mono">2025</span>
                  <span className="text-[var(--text-primary)]">Chennai Culinary Guild · Five-Star Excellence</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Full-width Interior Parallax Feature */}
      <div
        ref={parallaxRef}
        className="relative min-h-[420px] py-16 sm:py-0 sm:h-[65vh] overflow-hidden flex items-center justify-center border-y border-[var(--border-gold)] mb-16 sm:mb-28 bg-[var(--bg-primary)] theme-transition"
      >
        <motion.div
          style={disableParallax ? undefined : { y: parallaxY }}
          className={`absolute inset-0 w-full ${disableParallax ? 'h-full' : '-top-[20%] -bottom-[20%] h-[140%]'}`}
        >
          <img
            src="/src/assets/images/restaurant_interior_1796106432814.jpg"
            alt="Atmospheric Dining Lounge"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className={`w-full h-full object-cover transition-all duration-700 ${
              isLight
                ? 'brightness-[0.92] contrast-[1.02] opacity-35'
                : 'brightness-[0.38] contrast-[1.1]'
            }`}
          />
          <div
            className={`absolute inset-0 transition-colors duration-700 ${
              isLight
                ? 'bg-gradient-to-t from-[#FAF6EE] via-[#FAF6EE]/65 to-[#FAF6EE]'
                : 'bg-gradient-to-t from-[#111111] via-transparent to-[#111111]'
            }`}
          />
        </motion.div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury block">
            Architectural Majesty
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[var(--text-primary)] font-normal leading-tight">
            Designed for Celebrations
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed max-w-xl mx-auto">
            From intimate couple booths and business lunch chambers to family banquet halls seating thirty, our spaces reflect Chennai’s grace and global stature.
          </p>
        </div>
      </div>

      {/* 5. Four Hospitality & Quality Pillars */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 mb-16 sm:mb-28">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury block mb-2">
            The Foundations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] font-normal">
            Our Hospitality & Quality Standards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {hospitalityPillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: 0.08 * i, duration: 0.45 }}
                className="p-5 sm:p-6 rounded-sm bg-[var(--bg-surface)] border border-[var(--border-faint)] hover:border-[var(--accent-gold)]/45 transition-all duration-300 shadow-lg"
              >
                <div className="w-10 h-10 rounded-sm bg-[var(--icon-box-bg)] border border-[var(--border-gold)] flex items-center justify-center text-[var(--icon-box-text)] mb-4 sm:mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg sm:text-xl text-[var(--text-primary)] mb-2">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] font-light leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 6. Reservation CTA Banner */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="p-6 sm:p-10 rounded-sm bg-gradient-to-b from-[var(--cta-card-from)] to-[var(--cta-card-to)] border border-[var(--border-gold)] space-y-5 sm:space-y-6 shadow-xl theme-transition">
          <h3 className="font-serif text-2xl sm:text-4xl text-[var(--text-primary)]">
            Experience The Grand Pavilion in Chennai
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mx-auto font-light leading-relaxed">
            Located at Khader Nawaz Khan Road, Nungambakkam. Open daily for Lunch (12:00 PM – 3:30 PM) and Dinner (7:00 PM – 11:45 PM).
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 pt-2 max-w-md sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => navigate('/reservations')}
              className="min-h-[48px] px-8 py-3.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[var(--btn-gold-hover)] transition-colors cursor-pointer"
            >
              Reserve a Table
            </button>
            <button
              type="button"
              onClick={() => navigate('/menu')}
              className="min-h-[48px] px-8 py-3.5 bg-[var(--btn-brown-bg)] border border-[var(--border-gold)] text-[var(--btn-brown-text)] text-xs uppercase tracking-[0.18em] hover:bg-[var(--btn-gold-bg)] hover:text-[var(--btn-gold-text)] transition-colors cursor-pointer"
            >
              Explore All 10 Cuisines
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
