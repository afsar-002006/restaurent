import { motion } from 'motion/react';
import { UtensilsCrossed } from 'lucide-react';

interface PlaceOrderButtonProps {
  total: number;
  disabled?: boolean;
  isSubmitting?: boolean;
  onClick: () => void;
  className?: string;
}

export default function PlaceOrderButton({
  total,
  disabled = false,
  isSubmitting = false,
  onClick,
  className = '',
}: PlaceOrderButtonProps) {
  return (
    <motion.button
      type="button"
      whileTap={disabled ? undefined : { scale: 0.985 }}
      disabled={disabled || isSubmitting}
      onClick={onClick}
      className={`w-full min-h-[48px] px-6 py-3.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-sans font-semibold tracking-[0.2em] uppercase transition-all shadow-lg hover:shadow-[0_0_25px_rgba(198,166,107,0.45)] inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${className}`}
    >
      <UtensilsCrossed className="w-4 h-4 shrink-0" />
      <span>
        {isSubmitting
          ? 'Sending Order...'
          : total > 0
            ? `Place Order · ₹${total}`
            : 'Place Order'}
      </span>
    </motion.button>
  );
}
