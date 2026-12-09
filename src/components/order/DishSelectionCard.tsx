import { motion } from 'motion/react';
import { Flame, Minus, Plus } from 'lucide-react';
import { CulturalDish } from '../../types';
import VegNonVegIndicator from '../common/VegNonVegIndicator';

interface DishSelectionCardProps {
  dish: CulturalDish;
  actionLabel: string;
  quantityOnLeaf: number;
  onAddToLeaf: (dish: CulturalDish) => void;
  onUpdateQuantity: (dishId: string, delta: number) => void;
}

export default function DishSelectionCard({
  dish,
  actionLabel,
  quantityOnLeaf,
  onAddToLeaf,
  onUpdateQuantity,
}: DishSelectionCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`group rounded-sm bg-[var(--bg-surface)] border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-md min-w-0 ${
        quantityOnLeaf > 0
          ? 'border-[var(--accent-gold)]/70 ring-1 ring-[#C6A66B]/25'
          : 'border-[var(--border-faint)] hover:border-[var(--accent-gold)]/45'
      }`}
    >
      <div>
        {/* Food Photograph */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]">
          <img
            src={dish.image}
            alt={dish.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] via-transparent to-transparent opacity-65" />

          <div className="absolute top-2 left-2 flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 bg-[var(--bg-primary)]/90 backdrop-blur-sm border border-[var(--border-gold)] text-[9px] sm:text-[10px] uppercase tracking-wider text-[var(--accent-gold-text)] font-mono">
              {dish.menuCategory}
            </span>
          </div>

          {quantityOnLeaf > 0 && (
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#C6A66B] text-[#111111] font-mono text-[10px] font-bold shadow">
              On Leaf ×{quantityOnLeaf}
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="p-2.5 sm:p-4 pb-2">
          <div className="flex items-center justify-between gap-1.5 mb-1.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <VegNonVegIndicator isVeg={dish.isVeg} size="sm" />
              {dish.spiceLevel && (
                <span className="inline-flex items-center gap-0.5 text-[10px] text-[var(--text-muted)] truncate">
                  <Flame className="w-3 h-3 text-amber-500 shrink-0" />
                  <span className="truncate">{dish.spiceLevel}</span>
                </span>
              )}
            </div>

            <span className="font-mono text-xs sm:text-sm font-semibold text-[var(--accent-gold-text)] shrink-0">
              {dish.currency}{dish.price}
            </span>
          </div>

          <h3 className="font-serif text-sm sm:text-base text-[var(--text-primary)] leading-snug line-clamp-2 mb-1">
            {dish.name}
          </h3>

          <p className="text-[11px] sm:text-xs text-[var(--text-muted)] font-light leading-relaxed line-clamp-2">
            {dish.description}
          </p>
        </div>
      </div>

      {/* Add to Leaf & Quantity Controls */}
      <div className="p-2.5 sm:p-4 pt-2 mt-auto">
        {quantityOnLeaf > 0 ? (
          <div className="flex items-center justify-between gap-1.5">
            <div className="inline-flex items-center border border-[var(--border-gold)] bg-[var(--bg-input-alt)] rounded-xs">
              <button
                type="button"
                aria-label={`Decrease ${dish.name} quantity`}
                onClick={() => onUpdateQuantity(dish.id, -1)}
                className="min-w-[38px] min-h-[42px] inline-flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 font-mono text-xs font-semibold text-[var(--text-primary)] tabular-nums">
                {quantityOnLeaf}
              </span>
              <button
                type="button"
                aria-label={`Increase ${dish.name} quantity`}
                onClick={() => onUpdateQuantity(dish.id, 1)}
                className="min-w-[38px] min-h-[42px] inline-flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => onAddToLeaf(dish)}
              className="flex-1 min-h-[42px] px-2 bg-[#C6A66B]/18 border border-[var(--accent-gold)]/60 text-[var(--accent-gold-text)] hover:bg-[var(--btn-gold-bg)] hover:text-[var(--btn-gold-text)] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
            >
              +1 More
            </motion.button>
          </div>
        ) : (
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => onAddToLeaf(dish)}
            className="w-full min-h-[44px] px-3 py-2 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-[11px] sm:text-xs font-sans font-semibold tracking-[0.14em] uppercase transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" />
            <span>{actionLabel}</span>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
