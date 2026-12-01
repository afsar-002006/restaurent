import { Link } from 'react-router-dom';
import { MapPin, MessageSquare } from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/restaurantData';

export default function Footer() {
  return (
    <footer className="relative bg-[var(--bg-footer)] border-t border-[var(--border-gold)] text-[var(--text-secondary)] pt-12 sm:pt-14 pb-24 lg:pb-10 overflow-hidden theme-transition">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-[#C6A66B]/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-12">
          {/* Col 1: Brand & Owner */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl tracking-[0.2em] text-[var(--text-primary)] uppercase">
                {RESTAURANT_INFO.name}
              </span>
            </div>
            <p className="text-xs tracking-[0.22em] text-[var(--accent-gold-text)] uppercase font-display-luxury">
              {RESTAURANT_INFO.subname} · Chennai
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-primary)] font-medium">
              {RESTAURANT_INFO.owner.title}: <span className="text-[var(--accent-gold-text)]">{RESTAURANT_INFO.owner.name}</span>
            </p>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Multi-cuisine luxury dining in Teynampet, Chennai — South Indian, North Indian, Arabian, Chinese, Italian & Coastal delicacies.
            </p>
            <div className="pt-1">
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
          <div className="space-y-2.5">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-primary)] font-medium">
              Explore Cuisines
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-xs sm:text-sm">
              {RESTAURANT_INFO.cuisinesList.map((c) => (
                <li key={c}>
                  <Link
                    to="/menu"
                    className="min-h-[40px] inline-flex items-center hover:text-[var(--accent-gold-text)] transition-colors"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Service Hours & Dining */}
          <div className="space-y-2.5">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-primary)] font-medium">
              Pavilion Hours
            </p>
            <div className="text-xs sm:text-sm space-y-1.5 text-[var(--text-muted)]">
              <p className="text-[var(--text-primary)] font-medium">Monday – Sunday</p>
              <p>Lunch: 12:00 PM – 3:30 PM</p>
              <p>Dinner: 7:00 PM – 11:45 PM</p>
              <div className="pt-1 text-xs text-[var(--accent-gold-text)]">
                Valet parking available on premises.
              </div>
            </div>
          </div>

          {/* Col 4: Location & Direct Line */}
          <div className="space-y-2.5">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-primary)] font-medium">
              Pavilion Location
            </p>
            <div className="text-xs sm:text-sm space-y-1.5 text-[var(--text-muted)]">
              <p className="text-[var(--text-primary)]">{RESTAURANT_INFO.address.line1}</p>
              <p>{RESTAURANT_INFO.address.area}, {RESTAURANT_INFO.address.city} – {RESTAURANT_INFO.address.postal}</p>
              <p className="pt-1 text-[var(--text-primary)] font-medium">
                Tel: {RESTAURANT_INFO.contact.phone}
              </p>
              <p className="text-xs text-[var(--accent-gold-text)]">
                Owner: {RESTAURANT_INFO.owner.name}
              </p>
              <a
                href={RESTAURANT_INFO.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm text-[var(--accent-gold-text)] hover:underline pt-0.5"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                View on Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Owner */}
        <div className="pt-6 border-t border-[var(--border-faint)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-faint)] text-center sm:text-left">
          <p>© {new Date().getFullYear()} Aurelia The Grand Pavilion · Teynampet, Chennai · Owned by {RESTAURANT_INFO.owner.name}.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1">
            <span>Times Food Awards Winner</span>
            <span className="hidden sm:inline">·</span>
            <span>FSSAI Certified Luxury Dining</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
