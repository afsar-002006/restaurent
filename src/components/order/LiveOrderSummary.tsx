import { PlacedDishSelection } from '../../types';
import SelectedDishList from './SelectedDishList';
import PlaceOrderButton from './PlaceOrderButton';

interface LiveOrderSummaryProps {
  cuisineName: string;
  surfaceNoun: string;
  items: PlacedDishSelection[];
  surfaceLabels: Record<string, string>;
  surfaceCount: number;
  onUpdateQuantity: (surfaceId: string, dishId: string, delta: number) => void;
  onRemoveDish: (surfaceId: string, dishId: string) => void;
  onOpenCheckout: () => void;
}

export default function LiveOrderSummary({
  cuisineName,
  surfaceNoun,
  items,
  surfaceLabels,
  surfaceCount,
  onUpdateQuantity,
  onRemoveDish,
  onOpenCheckout,
}: LiveOrderSummaryProps) {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  return (
    <div className="rounded-sm bg-[var(--bg-surface)] border border-[var(--border-gold)] p-4 sm:p-5 space-y-4 shadow-xl theme-transition">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-faint)]">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold-text)] font-display-luxury block">
            Live Feast Summary
          </span>
          <h3 className="font-serif text-lg sm:text-xl text-[var(--text-primary)]">
            {cuisineName}
          </h3>
        </div>
        <div className="text-right font-mono text-xs text-[var(--text-muted)]">
          <div>{totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}</div>
          <div className="text-[var(--accent-gold-text)]">
            {surfaceCount} {surfaceNoun}{surfaceCount > 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Selected Dishes List with Quantity & Remove */}
      <SelectedDishList
        items={items}
        surfaceLabels={surfaceLabels}
        showSurfaceTag={surfaceCount > 1}
        onUpdateQuantity={onUpdateQuantity}
        onRemoveDish={onRemoveDish}
      />

      {/* Price Breakdown */}
      <div className="pt-3 border-t border-[var(--border-faint)] space-y-1.5 text-xs">
        <div className="flex justify-between text-[var(--text-muted)]">
          <span>Dishes Subtotal</span>
          <span className="font-mono text-[var(--text-primary)]">₹{subtotal}</span>
        </div>
        <div className="flex justify-between text-[var(--text-muted)]">
          <span>GST (5%)</span>
          <span className="font-mono text-[var(--text-primary)]">₹{gst}</span>
        </div>
        <div className="flex justify-between pt-2 border-t border-[var(--border-faint)] text-sm font-semibold">
          <span className="text-[var(--text-primary)]">Total Feast Amount</span>
          <span className="font-mono text-base text-[var(--accent-gold-text)]">₹{total}</span>
        </div>
      </div>

      <PlaceOrderButton
        total={total}
        disabled={items.length === 0}
        onClick={onOpenCheckout}
      />
    </div>
  );
}
