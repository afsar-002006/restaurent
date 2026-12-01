import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { Compass, HeartHandshake, Flame, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { RESTAURANT_INFO } from '../data/restaurantData';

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
      desc: 'Tandoor masters, Cantonese wok chefs, Italian pizzaiolos, and South Indian spice specialists each command dedicated kitchen sections.',
      icon: Flame
    },
    {
      title: 'Uncompromised Terroir Sourcing',
      desc: 'Dawn-landed Bay of Bengal seafood, Pollachi coconuts, Tellicherry pepper, Kashmiri saffron, and imported Italian double-zero flour.',
      icon: Compass
    },
    {
      title: 'Warm Tamizh Hospitality',
      desc: 'Guided by "Virunthinar Potruthal" and owner Afsar Ali, every guest is welcomed with intuitive, attentive service.',
      icon: HeartHandshake
    },
    {
      title: 'FSSAI & Global Safety Rigor',
      desc: 'Temperature-controlled storage, purified culinary water, and pristine hygiene adhering to five-star standards.',
      icon: ShieldCheck
    }
  ];

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] pt-24 sm:pt-28 pb-16 sm:pb-20 theme-transition">

      {/* 1. Header & Chronicle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 mb-12 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto space-y-3 max-w-2xl"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="h-[1px] w-6 sm:w-8 bg-[var(--accent-gold)]/50" />
            <span className="text-xs uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury">
              Heritage & Craft
            </span>
            <div className="h-[1px] w-6 sm:w-8 bg-[var(--accent-gold)]/50" />
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[var(--text-primary)] tracking-wide">
            The Story of Aurelia Pavilion
          </h1>

          <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed max-w-xl mx-auto">
            Owned by <strong className="text-[var(--text-primary)] font-medium">{RESTAURANT_INFO.owner.name}</strong> in Teynampet, Chennai — luxury multi-cuisine dining crafted with authenticity.
          </p>
        </motion.div>
      </div>

      {/* 2. Restaurant Story Editorial Split */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 mb-14 sm:mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">

          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <span className="text-xs uppercase tracking-[0.22em] sm:tracking-[0.25em] text-[var(--accent-gold-text)] font-display-luxury block">
              Origin · Teynampet, Chennai · Owner: {RESTAURANT_INFO.owner.name}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-[var(--text-primary)] font-normal leading-snug">
              "We built a dining pavilion where each world cuisine is treated with reverence, not compromise."
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed">
              <p>
                Established in Teynampet, Chennai by proprietor <strong className="text-[var(--text-primary)] font-medium">{RESTAURANT_INFO.owner.name}</strong>, Aurelia brings families and connoisseurs together over Chettinad pepper seafood, Awadhi dum biryani, wood-fired sourdough pizza, and Cantonese dim sum.
              </p>
              <p>
                Each cuisine is prepared in its own dedicated sanctuary by specialist chefs using heirloom ovens, woks, and stone grinders.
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
      <section className="py-14 sm:py-20 bg-[var(--bg-secondary)] border-y border-[var(--border-gold)] mb-14 sm:mb-20 theme-transition">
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

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury">
                  Culinary Leadership
                </span>
                <div className="h-[1px] w-8 bg-[var(--accent-gold)]/40" />
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl text-[var(--text-primary)] font-normal">
                Master Chefs of the Pavilion
              </h2>
              <p className="text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[var(--accent-gold-text)] font-display-luxury">
                4 Distinct Brigades · Curated under Owner {RESTAURANT_INFO.owner.name}
              </p>

              <div className="space-y-3 text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed">
                <p>
                  Our kitchens are led by seasoned culinary veterans from Lucknow, Dubai, Naples, and Singapore—preserving the authentic soul of every regional and global dish.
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
        className="relative min-h-[380px] py-14 sm:py-0 sm:h-[58vh] overflow-hidden flex items-center justify-center border-y border-[var(--border-gold)] mb-14 sm:mb-20 bg-[var(--bg-primary)] theme-transition"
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
            className={`w-full h-full object-cover transition-all duration-700 ${isLight
              ? 'brightness-[0.92] contrast-[1.02] opacity-35'
              : 'brightness-[0.38] contrast-[1.1]'
              }`}
          />
          <div
            className={`absolute inset-0 transition-colors duration-700 ${isLight
              ? 'bg-gradient-to-t from-[#FAF6EE] via-[#FAF6EE]/65 to-[#FAF6EE]'
              : 'bg-gradient-to-t from-[#111111] via-transparent to-[#111111]'
              }`}
          />
        </motion.div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-3.5">
          <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury block">
            Architectural Majesty
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[var(--text-primary)] font-normal leading-tight">
            Designed for Celebrations
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed max-w-xl mx-auto">
            From intimate couple booths and business chambers to family banquet halls in Teynampet, Chennai.
          </p>
        </div>
      </div>

      {/* 5. Four Hospitality & Quality Pillars */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 mb-14 sm:mb-20">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury block mb-2">
            The Foundations
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[var(--text-primary)] font-normal">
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
                <div className="w-10 h-10 rounded-sm bg-[var(--icon-box-bg)] border border-[var(--border-gold)] flex items-center justify-center text-[var(--icon-box-text)] mb-4">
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
        <div className="p-6 sm:p-9 rounded-sm bg-gradient-to-b from-[var(--cta-card-from)] to-[var(--cta-card-to)] border border-[var(--border-gold)] space-y-4 sm:space-y-5 shadow-xl theme-transition">
          <h3 className="font-serif text-2xl sm:text-3xl text-[var(--text-primary)]">
            Visit Aurelia · Teynampet, Chennai
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mx-auto font-light leading-relaxed">
            {RESTAURANT_INFO.address.line1}, {RESTAURANT_INFO.address.area}, {RESTAURANT_INFO.address.city} · Owner: {RESTAURANT_INFO.owner.name} · Tel: {RESTAURANT_INFO.contact.phone}
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 pt-1 max-w-md sm:max-w-none mx-auto">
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
