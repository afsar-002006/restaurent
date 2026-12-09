import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarCheck, MessageSquare } from 'lucide-react';
import { RESTAURANT_INFO } from '../../data/restaurantData';

export default function MobileBookingBar() {
  const location = useLocation();
  const navigate = useNavigate();

  // Hide on reservations or cultural order page (which has its own sticky order bar)
  const hideBar = location.pathname === '/reservations' || location.pathname === '/order' || location.pathname === '/feast';

  return (
    <AnimatePresence>
      {!hideBar && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[var(--bg-primary)]/95 backdrop-blur-md border-t border-[var(--border-gold)] px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(0,0,0,0.35)] theme-transition"
        >
          <div className="max-w-lg mx-auto flex items-center gap-2.5">
            <a
              href={RESTAURANT_INFO.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Concierge"
              title="WhatsApp Concierge"
              className="min-w-[48px] min-h-[48px] px-3 bg-[var(--btn-brown-bg)] border border-[var(--border-gold)] text-[#C6A66B] hover:bg-[var(--btn-gold-bg)] hover:text-[var(--btn-gold-text)] inline-flex items-center justify-center transition-colors shrink-0"
            >
              <MessageSquare className="w-5 h-5" />
            </a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/reservations')}
              className="flex-1 min-h-[48px] px-5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-sans font-semibold tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2.5 shadow-[0_4px_20px_rgba(198,166,107,0.3)] transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" />
              <span>Book a Table</span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
