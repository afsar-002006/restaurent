import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Clock, MapPin, Phone, MessageSquare } from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/restaurantData';
import { useTheme } from '../../context/ThemeContext';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isLight } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Build Feast', path: '/order' },
    { label: 'Menu', path: '/menu' },
    { label: 'About Us', path: '/about' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Reservations', path: '/reservations' },
  ];

  const headerBgClass = isScrolled
    ? isLight
      ? 'bg-[#FAF6EE]/94 backdrop-blur-md border-b border-[var(--border-gold)] py-2.5 sm:py-3.5 shadow-lg shadow-[#38251C]/8'
      : 'bg-[#111111]/94 backdrop-blur-md border-b border-[#C6A66B]/25 py-2.5 sm:py-3.5 shadow-2xl shadow-black/80'
    : isLight
      ? 'bg-gradient-to-b from-[#FAF6EE]/92 via-[#FAF6EE]/65 to-transparent py-3 sm:py-5'
      : 'bg-gradient-to-b from-[#111111]/90 via-[#111111]/50 to-transparent py-3 sm:py-5';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBgClass}`}
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 md:px-10 flex items-center justify-between gap-2 sm:gap-4 md:gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="group flex items-center gap-2 sm:gap-3 min-h-[44px] text-[15px] sm:text-lg md:text-xl font-serif-luxury font-medium tracking-[0.16em] sm:tracking-[0.25em] text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] transition-colors whitespace-nowrap shrink-0"
          >
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full border border-[var(--accent-gold)] group-hover:scale-125 transition-transform duration-300 shrink-0" />
            <span className="uppercase">{RESTAURANT_INFO.name}</span>
            <span className="hidden sm:inline text-[10px] tracking-[0.2em] font-sans text-[var(--accent-gold-text)] font-light">
              CHENNAI
            </span>
          </Link>

          {/* Zone 2: Clean 6 Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-sans tracking-[0.16em] xl:tracking-[0.18em] uppercase text-[var(--text-secondary)]">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative py-2.5 transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[var(--text-primary)] font-medium' : 'hover:text-[var(--accent-gold-text)]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-1 left-0 right-0 h-[1.5px] bg-[var(--accent-gold)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Theme Switch + Primary Action (Tablet/Desktop) */}
          <div className="hidden sm:flex items-center gap-2 md:gap-3 shrink-0">
            <ThemeToggle />

            <a
              href={RESTAURANT_INFO.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[var(--accent-gold-text)] hover:text-[var(--text-primary)] transition-colors"
              title="Chat with Concierge on WhatsApp"
              aria-label="Chat with Concierge on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>

            <button
              onClick={() => navigate('/reservations')}
              className="min-h-[44px] px-5 py-2.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-sans font-semibold tracking-[0.18em] uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(198,166,107,0.45)] cursor-pointer whitespace-nowrap shrink-0"
            >
              Reserve a Table
            </button>
          </div>

          {/* Mobile Controls (< lg) */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-3 shrink-0">
            <div className="sm:hidden">
              <ThemeToggle compact />
            </div>
            <button
              onClick={() => navigate('/reservations')}
              className="sm:hidden min-h-[44px] px-3 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-[11px] font-sans font-semibold tracking-[0.14em] uppercase inline-flex items-center justify-center cursor-pointer whitespace-nowrap"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Hamburger Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="fixed inset-0 z-40 bg-[var(--bg-primary)] flex flex-col justify-between px-6 sm:px-8 pt-24 pb-[max(2.5rem,env(safe-area-inset-bottom))] overflow-y-auto lg:hidden theme-transition"
          >
            <div className="flex flex-col gap-2 my-auto py-4">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                >
                  <Link
                    to={link.path}
                    className={`font-serif-luxury text-2xl sm:text-4xl tracking-wider min-h-[48px] py-2 flex items-center justify-between border-b border-[var(--border-faint)] transition-colors ${
                      location.pathname === link.path
                        ? 'text-[var(--accent-gold-text)] italic'
                        : 'text-[var(--text-primary)] hover:text-[var(--accent-gold-text)]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {location.pathname === link.path && (
                      <span className="w-2 h-2 rounded-full bg-[var(--accent-gold)]" />
                    )}
                  </Link>
                </motion.div>
              ))}

              <div className="pt-4">
                <ThemeToggle showLabel />
              </div>

              <div className="pt-4 space-y-3">
                <button
                  onClick={() => {
                    navigate('/reservations');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full min-h-[48px] py-3.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-semibold tracking-[0.2em] uppercase cursor-pointer transition-colors"
                >
                  Reserve a Table
                </button>

                <a
                  href={RESTAURANT_INFO.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] py-3.5 bg-[var(--btn-brown-bg)] text-[var(--btn-brown-text)] text-xs font-medium tracking-[0.18em] uppercase flex items-center justify-center gap-2 border border-[var(--border-gold)]"
                >
                  <MessageSquare className="w-4 h-4 text-[#C6A66B]" />
                  WhatsApp Concierge
                </a>
              </div>
            </div>

            {/* Micro Details at bottom */}
            <div className="border-t border-[var(--border-gold)] pt-5 text-xs text-[var(--text-secondary)] space-y-2.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--accent-gold-text)] shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address.line1}, {RESTAURANT_INFO.address.area}, Chennai</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[var(--accent-gold-text)] shrink-0 mt-0.5" />
                <span>Mon – Sun: 12:00 PM – 3:30 PM · 7:00 PM – 11:45 PM</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[var(--accent-gold-text)] shrink-0" />
                <span>{RESTAURANT_INFO.contact.phone}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
