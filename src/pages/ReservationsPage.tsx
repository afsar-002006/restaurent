import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  ExternalLink,
  Info
} from 'lucide-react';
import { RESTAURANT_INFO, SEATING_AREAS } from '../data/restaurantData';
import { ReservationFormData, ConfirmedBooking } from '../types';
import { useTheme } from '../context/ThemeContext';

export default function ReservationsPage() {
  const { isLight } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState<ReservationFormData>({
    fullName: '',
    phone: '',
    email: '',
    guests: 4,
    date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    timeSlot: '7:30 PM',
    seatingArea: 'grand_pavilion',
    cuisinePreference: 'All Cuisines Experience',
    specialRequests: ''
  });

  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Time Slots
  const lunchSlots = ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM'];
  const dinnerSlots = ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const ref = `AUR-CHN-${Math.floor(100000 + Math.random() * 900000)}`;
      const booking: ConfirmedBooking = {
        ...formData,
        bookingReference: ref,
        createdAt: new Date().toLocaleDateString('en-IN', {
          month: 'long',
          day: 'numeric',
          year: 'numeric'
        }),
        status: 'Pending Staff Verification'
      };

      setConfirmedBooking(booking);
      setIsSubmitting(false);

      // Gold & Champagne confetti
      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
          colors: isLight
            ? ['#C6A66B', '#9E7D43', '#38251C', '#E0C798']
            : ['#C6A66B', '#E0C798', '#F5F0E8', '#9E7D43']
        });
      } catch {
        // Fallback
      }
    }, 850);
  };

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] pt-24 sm:pt-32 pb-20 sm:pb-24 theme-transition">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 mb-10 sm:mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-3.5 sm:space-y-4 max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="h-[1px] w-6 sm:w-8 bg-[var(--accent-gold)]/50" />
            <span className="text-xs uppercase tracking-[0.22em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury">
              Reservations & Inquiries
            </span>
            <div className="h-[1px] w-6 sm:w-8 bg-[var(--accent-gold)]/50" />
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[var(--text-primary)] tracking-wide">
            Reserve Your Pavilion Table
          </h1>

          <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed max-w-xl mx-auto">
            Book an unforgettable multi-cuisine celebration at Khader Nawaz Khan Road, Nungambakkam. Tables are confirmed by our concierge brigade.
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <AnimatePresence mode="wait">
          {!confirmedBooking ? (
            /* Booking Form & Contact Split */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
              
              {/* Left Column: Interactive Reservation Form */}
              <div className="lg:col-span-8">
                <form
                  onSubmit={handleSubmit}
                  className="bg-[var(--bg-surface)] border border-[var(--border-gold)] rounded-sm p-5 sm:p-8 md:p-10 shadow-2xl space-y-7 sm:space-y-8 theme-transition"
                >
                  {/* Step 1: Party Size & Date */}
                  <div className="space-y-4">
                    <span className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[var(--accent-gold-text)] font-display-luxury block">
                      01. Party Size & Preferred Date
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                      {/* Guest Count */}
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[var(--text-primary)] mb-2 font-medium">
                          Number of Guests
                        </label>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {[1, 2, 4, 6, 8, 10].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setFormData({ ...formData, guests: num })}
                              className={`min-h-[44px] py-2.5 text-xs font-mono tabular-nums border transition-colors cursor-pointer ${
                                formData.guests === num
                                  ? 'bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] border-[var(--btn-gold-bg)] font-bold'
                                  : 'bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]/50'
                              }`}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                        {formData.guests >= 8 && (
                          <p className="text-xs text-[var(--accent-gold-text)] mt-2">
                            * Large gatherings of 8+ guests are accommodated in our private banquet salon.
                          </p>
                        )}
                      </div>

                      {/* Date Picker */}
                      <div>
                        <label
                          htmlFor="reservation-date"
                          className="block text-xs uppercase tracking-wider text-[var(--text-primary)] mb-2 font-medium"
                        >
                          Dining Date
                        </label>
                        <input
                          id="reservation-date"
                          type="date"
                          required
                          value={formData.date}
                          min={new Date().toISOString().split('T')[0]}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full min-h-[44px] py-2.5 px-3 bg-[var(--bg-input)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Time Slot Selection */}
                  <div className="space-y-4 pt-6 border-t border-[var(--border-subtle)]">
                    <span className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[var(--accent-gold-text)] font-display-luxury block">
                      02. Dining Time Slot
                    </span>

                    <div className="space-y-3">
                      <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
                        Dinner Service (7:00 PM – 11:45 PM)
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                        {dinnerSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setFormData({ ...formData, timeSlot: slot })}
                            className={`min-h-[44px] py-2 px-2 text-xs font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                              formData.timeSlot === slot
                                ? 'bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] border-[var(--btn-gold-bg)] font-bold shadow-md'
                                : 'bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]/40'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>

                      <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider pt-2">
                        Lunch Service (12:00 PM – 3:30 PM)
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                        {lunchSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setFormData({ ...formData, timeSlot: slot })}
                            className={`min-h-[44px] py-2 px-2 text-xs font-mono border transition-colors cursor-pointer whitespace-nowrap ${
                              formData.timeSlot === slot
                                ? 'bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] border-[var(--btn-gold-bg)] font-bold shadow-md'
                                : 'bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]/40'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Seating Enclave Selection */}
                  <div className="space-y-4 pt-6 border-t border-[var(--border-subtle)]">
                    <span className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[var(--accent-gold-text)] font-display-luxury block">
                      03. Seating Atmosphere
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                      {SEATING_AREAS.map((opt) => {
                        const isSelected = formData.seatingArea === opt.id;
                        return (
                          <button
                            type="button"
                            key={opt.id}
                            onClick={() => setFormData({ ...formData, seatingArea: opt.id })}
                            className={`w-full text-left p-4 rounded-xs border cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-[var(--bg-surface-active)] border-[var(--accent-gold)] shadow-lg'
                                : 'bg-[var(--bg-input)] border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/40'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <h4 className="font-serif text-base text-[var(--text-primary)]">
                                {opt.name}
                              </h4>
                              {isSelected && <CheckCircle2 className="w-4 h-4 text-[var(--accent-gold-text)] shrink-0" />}
                            </div>
                            <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-2">
                              {opt.description}
                            </p>
                            <div className="text-[11px] text-[var(--accent-gold-text)] font-mono">
                              {opt.capacity}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 4: Primary Cuisine Focus & Guest Details */}
                  <div className="space-y-4 pt-6 border-t border-[var(--border-subtle)]">
                    <span className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[var(--accent-gold-text)] font-display-luxury block">
                      04. Patron Information (+91 Country Code)
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="patron-name"
                          className="block text-xs text-[var(--text-primary)] mb-1.5 font-medium"
                        >
                          Customer Full Name *
                        </label>
                        <input
                          id="patron-name"
                          type="text"
                          required
                          placeholder="e.g. Sundararajan Natarajan"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full min-h-[44px] py-2.5 px-3 bg-[var(--bg-input)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:border-[var(--accent-gold)] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="patron-phone"
                          className="block text-xs text-[var(--text-primary)] mb-1.5 font-medium"
                        >
                          Mobile Number (+91) *
                        </label>
                        <div className="flex">
                          <span className="inline-flex items-center px-3 bg-[var(--bg-input-addon)] border border-r-0 border-[var(--border-subtle)] text-xs text-[var(--accent-gold-text)] font-mono">
                            +91
                          </span>
                          <input
                            id="patron-phone"
                            type="tel"
                            required
                            placeholder="98402 12345"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full min-h-[44px] py-2.5 px-3 bg-[var(--bg-input)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:border-[var(--accent-gold)] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="patron-email"
                          className="block text-xs text-[var(--text-primary)] mb-1.5 font-medium"
                        >
                          Email Address *
                        </label>
                        <input
                          id="patron-email"
                          type="email"
                          required
                          placeholder="patron@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full min-h-[44px] py-2.5 px-3 bg-[var(--bg-input)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:border-[var(--accent-gold)] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="patron-cuisine"
                          className="block text-xs text-[var(--text-primary)] mb-1.5 font-medium"
                        >
                          Cuisine Focus / Occasion
                        </label>
                        <select
                          id="patron-cuisine"
                          value={formData.cuisinePreference}
                          onChange={(e) => setFormData({ ...formData, cuisinePreference: e.target.value })}
                          className="w-full min-h-[44px] py-2.5 px-3 bg-[var(--bg-input)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                        >
                          <option>All Cuisines Experience</option>
                          <option>South Indian Seafood Special</option>
                          <option>Awadhi Royal Dum Biryani Feast</option>
                          <option>Arabian Grill & Mandi Evening</option>
                          <option>Wood-Fired Italian Dinner</option>
                          <option>Birthday / Anniversary Celebration</option>
                          <option>Corporate Dinner & Conclave</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="patron-requests"
                        className="block text-xs text-[var(--text-primary)] mb-1.5 font-medium"
                      >
                        Special Requests / Dietary Requirements
                      </label>
                      <textarea
                        id="patron-requests"
                        rows={3}
                        placeholder="e.g. Jain food options, high chair for infant, anniversary floral setup, quiet corner table"
                        value={formData.specialRequests}
                        onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                        className="w-full py-2.5 px-3 bg-[var(--bg-input)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:border-[var(--accent-gold)] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Submission CTA & Clarity Notice */}
                  <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-2 text-xs text-[var(--text-muted)]">
                      <Info className="w-4 h-4 text-[var(--accent-gold-text)] shrink-0 mt-0.5 sm:mt-0" />
                      <span className="text-xs">
                        Table allocations are verified and confirmed by staff via WhatsApp/SMS.
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] font-semibold text-xs font-sans tracking-[0.2em] uppercase hover:bg-[var(--btn-gold-hover)] transition-all cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? 'Transmitting Request...' : 'Submit Reservation Request'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Right Column: WhatsApp Direct, Google Maps & Venue Dossier */}
              <div className="lg:col-span-4 space-y-5 sm:space-y-6">
                
                {/* Instant WhatsApp Enquiry Card */}
                <div className="p-6 sm:p-8 rounded-sm bg-[var(--bg-surface)] border border-[var(--border-gold)] space-y-4 shadow-xl theme-transition">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--accent-gold-text)] font-display-luxury">
                    <MessageSquare className="w-4 h-4" /> Direct WhatsApp Assistance
                  </div>
                  <h4 className="font-serif text-xl text-[var(--text-primary)]">
                    Need Immediate Assistance?
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    Chat directly with our reservation majordomo on WhatsApp for same-day bookings, private salon requests, or customized multi-course menus.
                  </p>
                  <a
                    href={RESTAURANT_INFO.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] py-3 px-4 bg-[#25D366] text-[#0B0C0E] text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#20ba5a] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" /> Open WhatsApp (+91 98402 88900)
                  </a>
                </div>

                {/* Google Maps Location Preview Card */}
                <div className="p-6 sm:p-8 rounded-sm bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4 text-xs sm:text-sm shadow-lg theme-transition">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--accent-gold-text)] font-display-luxury">
                    <MapPin className="w-4 h-4" /> Chennai Location
                  </div>

                  {/* Interactive Map Visual */}
                  <div className="relative aspect-[16/9] w-full rounded-xs overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-input)]">
                    <iframe
                      title="Aurelia Chennai Location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6387063628404!2d80.24479907577508!3d13.058641987265147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526644fcfbb82b%3A0xbcfc493922d05776!2sKhader%20Nawaz%20Khan%20Rd%2C%20Nungambakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                      className={`w-full h-full border-0 filter transition-all ${
                        isLight ? 'grayscale contrast-105 opacity-95' : 'grayscale contrast-125 opacity-85'
                      }`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 pointer-events-none border border-[var(--border-gold)]" />
                  </div>

                  <div className="pt-2">
                    <p className="text-[var(--text-primary)] font-semibold">{RESTAURANT_INFO.address.line1}</p>
                    <p className="text-[var(--text-muted)]">{RESTAURANT_INFO.address.area}, {RESTAURANT_INFO.address.city} – {RESTAURANT_INFO.address.postal}</p>
                    <p className="text-xs text-[var(--accent-gold-text)] mt-1">{RESTAURANT_INFO.valet}</p>
                  </div>

                  <a
                    href={RESTAURANT_INFO.address.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm text-[var(--accent-gold-text)] hover:underline pt-1 font-medium"
                  >
                    Open in Google Maps App <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Direct Phone & Email */}
                <div className="p-5 sm:p-6 rounded-sm bg-[var(--bg-surface)] border border-[var(--border-faint)] space-y-3 text-xs sm:text-sm shadow-md theme-transition">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[var(--accent-gold-text)] shrink-0" />
                    <div>
                      <p className="text-[var(--text-muted)]">Concierge Line</p>
                      <p className="text-[var(--text-primary)] font-medium">{RESTAURANT_INFO.contact.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2 border-t border-[var(--border-faint)]">
                    <Mail className="w-4 h-4 text-[var(--accent-gold-text)] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[var(--text-muted)]">Private Dining Email</p>
                      <p className="text-[var(--text-primary)] font-medium break-all">{RESTAURANT_INFO.contact.conciergeEmail}</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          ) : (
            /* Booking Confirmation Interface */
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mx-auto bg-[var(--bg-surface-alt)] border border-[var(--accent-gold)] rounded-sm p-6 sm:p-10 md:p-12 shadow-[0_0_40px_rgba(198,166,107,0.25)] text-center space-y-6 sm:space-y-8 theme-transition"
            >
              <div className="w-16 h-16 rounded-full bg-[#C6A66B]/15 border border-[var(--accent-gold)] flex items-center justify-center mx-auto text-[var(--accent-gold-text)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury block mb-2">
                  Request Received
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl text-[var(--text-primary)] font-normal mb-2">
                  Vanakkam, {confirmedBooking.fullName}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-md mx-auto">
                  Your table request at Aurelia Grand Pavilion has been logged. Our restaurant concierge staff will contact you at <strong>+91 {confirmedBooking.phone}</strong> via WhatsApp / Phone to confirm table availability.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-sm p-4 sm:p-6 text-left space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                  <span className="text-xs text-[var(--text-muted)]">Booking Reference ID</span>
                  <span className="font-mono text-sm text-[var(--accent-gold-text)] tracking-wider font-semibold">
                    {confirmedBooking.bookingReference}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div>
                    <span className="text-[var(--text-muted)] block mb-0.5">Reservation Date & Time</span>
                    <span className="text-[var(--text-primary)] font-medium">
                      {confirmedBooking.date} at {confirmedBooking.timeSlot}
                    </span>
                  </div>

                  <div>
                    <span className="text-[var(--text-muted)] block mb-0.5">Guests</span>
                    <span className="text-[var(--text-primary)] font-medium">
                      {confirmedBooking.guests} {confirmedBooking.guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </div>

                  <div>
                    <span className="text-[var(--text-muted)] block mb-0.5">Seating Enclave</span>
                    <span className="text-[var(--text-primary)] font-medium capitalize">
                      {confirmedBooking.seatingArea.replace('_', ' ')}
                    </span>
                  </div>

                  <div>
                    <span className="text-[var(--text-muted)] block mb-0.5">Cuisine Focus</span>
                    <span className="text-[var(--text-primary)] font-medium">
                      {confirmedBooking.cuisinePreference}
                    </span>
                  </div>
                </div>

                {confirmedBooking.specialRequests && (
                  <div className="pt-3 border-t border-[var(--border-subtle)] text-xs sm:text-sm">
                    <span className="text-[var(--text-muted)] block mb-0.5">Special Dietary & Seating Requests</span>
                    <span className="text-[var(--text-primary)]">{confirmedBooking.specialRequests}</span>
                  </div>
                )}
              </div>

              {/* WhatsApp instant acknowledgement button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 pt-2">
                <a
                  href={`https://wa.me/919840288900?text=Hello%20Aurelia%20Concierge%2C%20my%20booking%20reference%20is%20${confirmedBooking.bookingReference}%20for%20${confirmedBooking.date}%20at%20${confirmedBooking.timeSlot}.%20Kindly%20confirm%20my%20table.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 bg-[#25D366] text-[#0B0C0E] text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 hover:bg-[#20ba5a] transition-colors"
                >
                  <MessageSquare className="w-4 h-4" /> Message Staff on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => setConfirmedBooking(null)}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 bg-transparent border border-[var(--accent-gold)]/50 text-[var(--accent-gold-text)] text-xs uppercase tracking-wider hover:bg-[#C6A66B]/10 transition-colors cursor-pointer"
                >
                  Book Another Table
                </button>
              </div>

              <div className="pt-2 text-xs text-[var(--text-subtle)]">
                * Note: Actual reservation confirmation is completed by our restaurant staff.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
