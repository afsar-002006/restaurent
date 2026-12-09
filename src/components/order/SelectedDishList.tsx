import { Minus, Plus, Trash2 } from 'lucide-react';
import { PlacedDishSelection } from '../../types';

interface SelectedDishListProps {
  items: PlacedDishSelection[];
  surfaceLabels: Record<string, string>;
  showSurfaceTag: boolean;
  onUpdateQuantity: (surfaceId: string, dishId: string, delta: number) => void;
  onRemoveDish: (surfaceId: string, dishId: string) => void;
}

export default function SelectedDishList({
  items,
  surfaceLabels,
  showSurfaceTag,
  onUpdateQuantity,
  onRemoveDish,
}: SelectedDishListProps) {
  if (items.length === 0) {
    return (
      <div className="py-6 text-center text-xs text-[var(--text-muted)] border border-dashed border-[var(--border-subtle)] rounded-xs">
        No dishes arranged yet. Click “Add” on any dish above to build your feast.
      </div>
    );
  }

  return (
    <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1" data-lenis-prevent>
      {items.map((item) => (
        <div
          key={`${item.surfaceId}-${item.id}`}
          className="p-2.5 sm:p-3 rounded-xs bg-[var(--bg-input-alt)] border border-[var(--border-faint)] flex items-center justify-between gap-2.5"
        >
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <img
              src={item.image}
              alt={item.name}
              className="w-10 h-10 rounded-full object-cover border border-[var(--border-gold)] shrink-0"
            />
            <div className="min-w-0">
              <p className="font-serif text-sm text-[var(--text-primary)] truncate">
                {item.name}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                <span className="font-mono text-[var(--accent-gold-text)]">
                  ₹{item.price * item.quantity}
                </span>
                <span>·</span>
                <span className="truncate">{item.servingPosition.zoneLabel}</span>
                {showSurfaceTag && surfaceLabels[item.surfaceId] && (
                  <>
                    <span>·</span>
                    <span className="text-[var(--accent-gold-text)]">{surfaceLabels[item.surfaceId]}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Quantity & Remove Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="inline-flex items-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] rounded-xs">
              <button
                type="button"
                aria-label={`Decrease ${item.name} quantity`}
                onClick={() => onUpdateQuantity(item.surfaceId, item.id, -1)}
                className="min-w-[34px] min-h-[36px] inline-flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-1.5 font-mono text-xs text-[var(--text-primary)] tabular-nums">
                {item.quantity}
              </span>
              <button
                type="button"
                aria-label={`Increase ${item.name} quantity`}
                onClick={() => onUpdateQuantity(item.surfaceId, item.id, 1)}
                className="min-w-[34px] min-h-[36px] inline-flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>

            <button
              type="button"
              aria-label={`Remove ${item.name}`}
              title={`Remove ${item.name}`}
              onClick={() => onRemoveDish(item.surfaceId, item.id)}
              className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-red-400 hover:text-red-300 border border-red-500/25 hover:border-red-500/50 rounded-xs cursor-pointer transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
