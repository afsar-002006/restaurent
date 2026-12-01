import { Link } from 'react-router-dom';
import { MapPin, MessageSquare } from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/restaurantData';

export default function Footer() {
  return (
    <footer className="relative bg-[var(--bg-footer)] border-t border-[var(--border-gold)] text-[var(--text-secondary)] pt-14 sm:pt-16 pb-28 lg:pb-12 overflow-hidden theme-transition">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-[#C6A66B]/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl tracking-[0.2em] text-[var(--text-primary)] uppercase">
                {RESTAURANT_INFO.name}
              </span>
            </div>
            <p className="text-xs tracking-[0.22em] text-[var(--accent-gold-text)] uppercase font-display-luxury">
              {RESTAURANT_INFO.subname} · Chennai
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Chennai's premier multi-cuisine culinary destination celebrating South Indian, North Indian, Arabian, Chinese, Italian, Continental and Coastal delicacies.
            </p>
            <div className="pt-2">
              <a
                href={RESTAURANT_INFO.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 bg-[var(--icon-box-bg)] border border-[var(--border-gold)] text-[var(--icon-box-text)] text-xs uppercase tracking-wider hover:bg-[var(--btn-gold-bg)] hover:text-[var(--btn-gold-text)] transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Concierge
              </a>
            </div>
          </div>

          {/* Col 2: Navigation & Cuisines */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-primary)] font-medium">
              Explore Cuisines
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs sm:text-sm">
              {RESTAURANT_INFO.cuisinesList.map((c) => (
                <li key={c}>
                  <Link
                    to="/menu"
                    className="min-h-[44px] inline-flex items-center hover:text-[var(--accent-gold-text)] transition-colors"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Service Hours & Dining */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-primary)] font-medium">
              Pavilion Hours
            </p>
            <div className="text-xs sm:text-sm space-y-2 text-[var(--text-muted)]">
              <p className="text-[var(--text-primary)] font-medium">Monday through Sunday</p>
              <p>Lunch Service: 12:00 PM – 3:30 PM</p>
              <p>Dinner Service: 7:00 PM – 11:45 PM</p>
              <div className="pt-2 text-xs text-[var(--accent-gold-text)]">
                {RESTAURANT_INFO.valet}
              </div>
            </div>
          </div>

          {/* Col 4: Location & Reservations */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-primary)] font-medium">
              Pavilion Location
            </p>
            <div className="text-xs sm:text-sm space-y-2 text-[var(--text-muted)]">
              <p className="text-[var(--text-primary)]">{RESTAURANT_INFO.address.line1}</p>
              <p>{RESTAURANT_INFO.address.area}, {RESTAURANT_INFO.address.city} – {RESTAURANT_INFO.address.postal}</p>
              <p className="text-xs text-[var(--accent-gold-text)]">{RESTAURANT_INFO.address.landmark}</p>
              <p className="pt-2 text-[var(--text-primary)] font-medium">
                Tel: {RESTAURANT_INFO.contact.phone}
              </p>
              <a
                href={RESTAURANT_INFO.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm text-[var(--accent-gold-text)] hover:underline pt-1"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                View on Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Accolades */}
        <div className="pt-8 border-t border-[var(--border-faint)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-faint)] text-center sm:text-left">
          <p>© {new Date().getFullYear()} Aurelia The Grand Pavilion, Chennai. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-2">
            <span>Times Food & Nightlife Awards Winner</span>
            <span className="hidden sm:inline">·</span>
            <span>Condé Nast Traveller Top Tables</span>
            <span className="hidden sm:inline">·</span>
            <span>FSSAI Certified Luxury Dining</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
