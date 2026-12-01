import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

export default function InteriorParallaxSection() {
  const containerRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const { isLight } = useTheme();
  const { isMobile, shouldSimplifyHeavyEffects } = useDeviceCapabilities();
  const disableParallax = isMobile || shouldSimplifyHeavyEffects;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[480px] py-20 sm:py-0 sm:h-[75vh] md:h-[80vh] overflow-hidden flex items-center justify-center border-y border-[var(--border-gold)] bg-[var(--bg-primary)] theme-transition"
    >
      {/* Parallax Background (static on mobile/low-end for 60fps scroll) */}
      <motion.div
        style={disableParallax ? undefined : { y: imageY }}
        className={`absolute inset-0 w-full ${disableParallax ? 'h-full' : '-top-[20%] -bottom-[20%] h-[140%]'}`}
      >
        <img
          src="/src/assets/images/restaurant_chennai_interior_1796107244649.jpg"
          alt="The Grand Dining Pavilion Chennai"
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
              ? 'bg-gradient-to-t from-[#FAF6EE] via-[#FAF6EE]/70 to-[#FAF6EE]'
              : 'bg-gradient-to-t from-[#111111] via-[#111111]/40 to-[#111111]'
          }`}
        />
      </motion.div>

      {/* Atmospheric Text Overlay */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="space-y-5 sm:space-y-6"
        >
          <span className="text-xs uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury block">
            The Dining Architecture · Nungambakkam
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[var(--text-primary)] font-normal leading-tight text-balance">
            A grand sanctuary of celebratory dining in Chennai.
          </h2>

          <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mx-auto font-light leading-relaxed">
            Double-height hand-carved ceilings, bespoke champagne gold chandeliers, and private velvet booths designed for magnificent family feasts and corporate banquets.
          </p>

          <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => navigate('/gallery')}
              className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 bg-transparent border border-[var(--accent-gold)]/60 text-[var(--accent-gold-text)] hover:bg-[#C6A66B]/15 hover:border-[var(--accent-gold)] text-xs font-sans tracking-[0.2em] uppercase transition-all cursor-pointer inline-flex items-center justify-center"
            >
              Tour The Visual Archive
            </button>
            <button
              type="button"
              onClick={() => navigate('/reservations')}
              className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-sans font-semibold tracking-[0.2em] uppercase transition-all cursor-pointer inline-flex items-center justify-center"
            >
              Reserve a Table
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
