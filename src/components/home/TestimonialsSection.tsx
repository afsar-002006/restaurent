import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/restaurantData';

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 md:py-36 bg-[var(--bg-primary)] border-b border-[var(--border-gold)] relative theme-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-2.5 sm:mb-3">
            <div className="h-[1px] w-8 bg-[var(--accent-gold)]/40" />
            <span className="text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[var(--accent-gold-text)] font-display-luxury">
              Patron Accolades
            </span>
            <div className="h-[1px] w-8 bg-[var(--accent-gold)]/40" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[var(--text-primary)]">
            Voices of Acclaim
          </h2>
        </div>

        {/* 3-Column Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.1 * index, duration: 0.55 }}
              className="p-6 sm:p-8 rounded-sm bg-[var(--bg-surface)] border border-[var(--border-faint)] hover:border-[var(--accent-gold)]/35 transition-all duration-300 flex flex-col justify-between shadow-lg theme-transition"
            >
              <div>
                {/* 5 Stars icon row */}
                <div className="flex items-center gap-1.5 mb-5 sm:mb-6 text-[#C6A66B]">
                  {Array.from({ length: item.ratingStars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C6A66B]" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="font-serif text-base sm:text-lg text-[var(--text-primary)] font-normal leading-relaxed mb-6 italic">
                  "{item.quote}"
                </blockquote>
              </div>

              {/* Attribution */}
              <div className="pt-5 sm:pt-6 border-t border-[var(--border-faint)]">
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] font-semibold">
                  {item.author}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)] mt-1">
                  <span>{item.designation}</span>
                  <span>·</span>
                  <span className="text-[var(--accent-gold-text)]">{item.source}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
