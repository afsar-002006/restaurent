import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/restaurantData';
import { useTheme } from '../../context/ThemeContext';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

export default function HeroSection() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const { isLight } = useTheme();
  const { isMobile, shouldSimplifyHeavyEffects } = useDeviceCapabilities();
  const disableParallax = isMobile || shouldSimplifyHeavyEffects;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[92svh] sm:min-h-[95svh] flex items-center justify-center overflow-hidden bg-[var(--bg-primary)] theme-transition"
    >
      {/* Background Image with Cinematic Parallax (simplified on mobile/low-end) */}
      <motion.div
        style={disableParallax ? undefined : { y: backgroundY }}
        className="absolute inset-0 z-0 scale-105 transform-gpu"
      >
        <img
          src="/src/assets/images/restaurant_chennai_interior_1796107244649.jpg"
          alt="The Grand Pavilion Interior in Chennai"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
          className={`w-full h-full object-cover object-center transition-all duration-700 ${isLight
            ? 'brightness-[0.95] contrast-[1.02] opacity-35'
            : 'brightness-[0.38] contrast-[1.1]'
            }`}
        />

        {/* Measured scrims ensuring >= 4.5:1 WCAG contrast */}
        <div
          className={`absolute inset-0 transition-colors duration-700 ${isLight
            ? 'bg-gradient-to-t from-[#FAF6EE] via-[#FAF6EE]/65 to-[#FAF6EE]/85'
            : 'bg-gradient-to-t from-[#111111] via-[#111111]/50 to-[#111111]/80'
            }`}
        />
        <div className="absolute inset-0 bg-radial-luxury opacity-70" />
      </motion.div>

      {/* Floating culinary plate highlight: desktop xl+ */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
        className="hidden xl:block absolute right-12 bottom-20 z-10 w-80 rounded-sm border border-[var(--border-gold)] bg-[var(--bg-surface-alt)]/92 backdrop-blur-md p-4 shadow-2xl theme-transition"
      >
        <div className="relative overflow-hidden mb-3 aspect-square rounded-sm">
          <img
            src="/src/assets/images/chennai_royal_biryani_1796107244084.jpg"
            alt="Awadhi Royal Dum Biryani"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute top-2 left-2 px-2.5 py-0.5 bg-[var(--bg-primary)]/90 text-[var(--accent-gold-text)] text-[10px] uppercase font-mono tracking-wider border border-[var(--border-gold)]">
            Pavilion Signature
          </div>
        </div>
        <div className="flex items-center justify-between">
          <p className="font-serif text-base text-[var(--text-primary)] font-medium">
            Awadhi Royal Dum Biryani
          </p>
          <span className="font-mono text-sm text-[var(--accent-gold-text)] font-bold">
            ₹920
          </span>
        </div>
        <p className="text-xs text-[var(--text-secondary)] font-light mt-0.5">
          Aged Dehradun basmati sealed in beaten copper handi
        </p>
      </motion.div>

      {/* Content Container */}
      <motion.div
        style={disableParallax ? undefined : { y: textY, opacity }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-20 pb-20 sm:py-20 text-center flex flex-col items-center sm:mt-6"
      >
        {/* Animated Brand Emblem & Accolade */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex items-center justify-center gap-2.5 sm:gap-3 mb-4 sm:mb-5 max-w-full"
        >
          <div className="h-[1px] w-6 sm:w-12 bg-gradient-to-r from-transparent to-[var(--accent-gold)]/80 shrink-0" />
          <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.28em] text-[var(--accent-gold-text)] font-display-luxury whitespace-nowrap">
            <span>The Grand Pavilion</span>
            <span>·</span>
            <span>Teynampet, Chennai</span>
          </div>
          <div className="h-[1px] w-6 sm:w-12 bg-gradient-to-l from-transparent to-[var(--accent-gold)]/80 shrink-0" />
        </motion.div>

        {/* Large Editorial Headline */}
        <h1 className="font-serif text-[1.9rem] sm:text-4xl md:text-6xl lg:text-7xl font-normal text-[var(--text-primary)] tracking-[0.02em] leading-[1.12] sm:leading-[1.08] mb-4 sm:mb-5 max-w-3xl text-balance">
          {RESTAURANT_INFO.tagline}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-sans text-sm sm:text-base text-[var(--text-secondary)] max-w-xl font-light leading-relaxed mb-7 sm:mb-8 tracking-wide text-balance"
        >
          {RESTAURANT_INFO.subheading}
        </motion.p>

        {/* Action CTAs: Build Cultural Feast, Explore Menu & Reserve a Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5 w-full sm:w-auto max-w-md sm:max-w-none"
        >
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/order')}
            className="w-full sm:w-auto min-h-[48px] px-6 sm:px-8 py-3.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-sans font-semibold tracking-[0.18em] sm:tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-[0_0_25px_rgba(198,166,107,0.5)] cursor-pointer inline-flex items-center justify-center"
          >
            Build Cultural Feast
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/menu')}
            className="w-full sm:w-auto min-h-[48px] px-6 sm:px-7 py-3.5 bg-[var(--bg-surface)]/80 border border-[var(--accent-gold)]/45 text-[var(--text-primary)] hover:bg-[#C6A66B]/15 hover:border-[var(--accent-gold)] text-xs font-sans font-medium tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer inline-flex items-center justify-center"
          >
            Explore Menu
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/reservations')}
            className="w-full sm:w-auto min-h-[48px] px-6 sm:px-7 py-3.5 bg-transparent border border-[var(--accent-gold)]/60 text-[var(--text-primary)] hover:bg-[#C6A66B]/15 hover:border-[var(--accent-gold)] text-xs font-sans font-medium tracking-[0.18em] sm:tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer inline-flex items-center justify-center"
          >
            Reserve a Table
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Smooth Scroll Down Indicator (desktop/tablet above mobile bar) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="hidden sm:flex absolute bottom-20 lg:bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-xs tracking-[0.25em] uppercase text-[var(--text-secondary)]/85 pointer-events-none"
      >
        <span className="text-[11px]">Scroll To Explore</span>
        <motion.div
          animate={shouldSimplifyHeavyEffects ? undefined : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-[var(--accent-gold-text)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
