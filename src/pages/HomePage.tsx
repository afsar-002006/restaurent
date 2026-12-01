import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, Phone, MessageSquare, ArrowRight, User } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import ExploreCuisinesSection from '../components/home/ExploreCuisinesSection';
import SignatureDishesSection from '../components/home/SignatureDishesSection';
import StoryIntroSection from '../components/home/StoryIntroSection';
import InteriorParallaxSection from '../components/home/InteriorParallaxSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import { RESTAURANT_INFO } from '../data/restaurantData';

export default function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] theme-transition">
      {/* 1. Full-screen Cinematic Hero */}
      <HeroSection />

      {/* 2. Explore Our 10 Multi-Cuisines */}
      <ExploreCuisinesSection />

      {/* 3. Signature Dishes & Chef's Specials */}
      <SignatureDishesSection />

      {/* 4. Restaurant Story & Chennai Heritage */}
      <StoryIntroSection />

      {/* 5. Architectural Interior Parallax */}
      <InteriorParallaxSection />

      {/* 6. Customer Testimonials & Critic Acclaim */}
      <TestimonialsSection />

      {/* 7. Opening Hours, Location & Direct Reservation Banner */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[var(--banner-from)] via-[var(--banner-via)] to-[var(--banner-to)] border-t border-[var(--border-gold)] relative overflow-hidden theme-transition">
        <div className="absolute inset-0 bg-radial-luxury opacity-40 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left: Headline & Booking Invitation */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury block">
                Grand Dining · Teynampet, Chennai
              </span>

              <h2 className="font-serif text-2xl sm:text-4xl font-normal text-[var(--text-primary)] leading-tight text-balance">
                Reserve your table for an extraordinary multi-cuisine experience.
              </h2>

              <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed max-w-xl">
                Family celebrations, business dinners, or weekend feasts across ten authentic cuisines—welcomed personally under owner {RESTAURANT_INFO.owner.name}.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/reservations')}
                  className="min-h-[48px] px-8 py-3.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-sans font-semibold tracking-[0.2em] uppercase transition-all shadow-lg hover:shadow-[0_0_25px_rgba(198,166,107,0.4)] cursor-pointer inline-flex items-center justify-center"
                >
                  Reserve a Table Now
                </button>

                <a
                  href={RESTAURANT_INFO.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-6 py-3.5 bg-[var(--btn-brown-bg)] border border-[var(--border-gold)] text-[var(--btn-brown-text)] hover:bg-[var(--btn-gold-bg)] hover:text-[var(--btn-gold-text)] text-xs font-sans font-medium tracking-[0.18em] uppercase transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#C6A66B]" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>

            {/* Right: Quick Location, Owner & Hours Dossier Card */}
            <div className="lg:col-span-5 bg-[var(--bg-surface)] border border-[var(--border-gold)] p-6 sm:p-7 rounded-sm space-y-5 shadow-2xl theme-transition">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-[var(--icon-box-bg)] border border-[var(--border-gold)] flex items-center justify-center text-[var(--icon-box-text)] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-xs sm:text-sm min-w-0">
                  <p className="text-[var(--text-primary)] font-semibold text-sm mb-0.5">
                    Pavilion Address
                  </p>
                  <p className="text-[var(--text-muted)] leading-relaxed">
                    {RESTAURANT_INFO.address.line1}, {RESTAURANT_INFO.address.area}, {RESTAURANT_INFO.address.city} – {RESTAURANT_INFO.address.postal}
                  </p>
                  <a
                    href={RESTAURANT_INFO.address.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-xs text-[var(--accent-gold-text)] hover:underline mt-0.5 font-medium"
                  >
                    Get Directions on Google Maps <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-[var(--border-faint)]">
                <div className="w-10 h-10 rounded-sm bg-[var(--icon-box-bg)] border border-[var(--border-gold)] flex items-center justify-center text-[var(--icon-box-text)] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-xs sm:text-sm space-y-1">
                  <p className="text-[var(--text-primary)] font-semibold text-sm">
                    Operating Hours
                  </p>
                  <p className="text-[var(--text-muted)]">Lunch: 12:00 PM – 3:30 PM</p>
                  <p className="text-[var(--text-muted)]">Dinner: 7:00 PM – 11:45 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-[var(--border-faint)]">
                <div className="w-10 h-10 rounded-sm bg-[var(--icon-box-bg)] border border-[var(--border-gold)] flex items-center justify-center text-[var(--icon-box-text)] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-xs sm:text-sm space-y-0.5">
                  <p className="text-[var(--text-primary)] font-semibold text-sm">
                    Direct Line
                  </p>
                  <p className="text-[var(--text-muted)]">{RESTAURANT_INFO.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-[var(--border-faint)]">
                <div className="w-10 h-10 rounded-sm bg-[var(--icon-box-bg)] border border-[var(--border-gold)] flex items-center justify-center text-[var(--icon-box-text)] shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="text-xs sm:text-sm space-y-0.5">
                  <p className="text-[var(--text-primary)] font-semibold text-sm">
                    {RESTAURANT_INFO.owner.title}
                  </p>
                  <p className="text-[var(--accent-gold-text)] font-medium">{RESTAURANT_INFO.owner.name}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
