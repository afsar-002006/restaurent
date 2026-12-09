import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { PlacedDishSelection } from '../../types';

interface FoodPlacementLayerProps {
  items: PlacedDishSelection[];
  activeDishId: string | null;
  highlightedDishId: string | null;
  onSelectDish: (dishId: string | null) => void;
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onRemoveDish: (dishId: string) => void;
}

export default function FoodPlacementLayer({
  items,
  activeDishId,
  highlightedDishId,
  onSelectDish,
  onUpdateQuantity,
  onRemoveDish,
}: FoodPlacementLayerProps) {
  const activeDish = items.find((item) => item.id === activeDishId) || null;

  return (
    <div
      className="absolute inset-0 z-10"
      onClick={() => onSelectDish(null)}
    >
      <AnimatePresence>
        {items.map((item) => {
          const isSelected = item.id === activeDishId;
          const isHighlighted = item.id === highlightedDishId;
          const { x, y, widthPct, rotation, zIndex } = item.servingPosition;

          // Vessel frame styling by dish role
          const isKatoriOrSweet =
            item.placementRole === 'payasam' ||
            item.placementRole === 'beverage' ||
            item.placementRole === 'side_poriyal';

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.4, y: -24 }}
              animate={{
                opacity: 1,
                scale: isHighlighted ? [1, 1.09, 1] : isSelected ? 1.05 : 1,
                y: 0,
              }}
              exit={{ opacity: 0, scale: 0.35, y: 12 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 22,
              }}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: `${widthPct}%`,
                zIndex: isSelected ? 40 : zIndex,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              onClick={(e) => {
                e.stopPropagation();
                onSelectDish(isSelected ? null : item.id);
              }}
            >
              <button
                type="button"
                aria-label={`${item.name}, quantity ${item.quantity}. Click to edit or remove.`}
                style={{ transform: `rotate(${rotation}deg)` }}
                className={`group relative w-full aspect-square rounded-full p-[3px] sm:p-1 transition-all duration-300 cursor-pointer focus:outline-none ${
                  isSelected || isHighlighted
                    ? 'ring-2 ring-[#E0C798] shadow-[0_0_24px_rgba(224,199,152,0.55)]'
                    : 'hover:ring-2 hover:ring-[#C6A66B]/80 shadow-[0_10px_22px_rgba(0,0,0,0.65)]'
                } ${
                  isKatoriOrSweet
                    ? 'bg-gradient-to-br from-[#E0C798] via-[#B8934E] to-[#6E5222]'
                    : 'bg-gradient-to-br from-[#2C2A27] via-[#1B1917] to-[#0D0C0B] border border-[#C6A66B]/45'
                }`}
              >
                {/* Dish Image inside natural plate/katori crop */}
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#141414]">
                  <img
                    src={item.image}
                    alt={item.name}
                    draggable={false}
                    className="w-full h-full object-cover scale-110 group-hover:scale-115 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15 pointer-events-none" />
                </div>

                {/* Quantity Badge */}
                <span
                  className="absolute -top-1 -right-1 min-w-[22px] h-[22px] sm:min-w-[24px] sm:h-[24px] px-1 rounded-full bg-[#C6A66B] text-[#111111] border border-[#111111] font-mono text-[10px] sm:text-[11px] font-bold flex items-center justify-center shadow-md"
                >
                  ×{item.quantity}
                </span>

                {/* Floating Name Pill below/over dish */}
                <span className="hidden sm:block absolute -bottom-2.5 left-1/2 -translate-x-1/2 max-w-[130px] truncate px-2 py-0.5 rounded-full bg-[#111111]/92 border border-[#C6A66B]/45 text-[10px] font-sans text-[#F5F0E8] shadow-md whitespace-nowrap pointer-events-none">
                  {item.name}
                </span>
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Interactive Dish Quick-Edit Popover when a placed dish is tapped */}
      <AnimatePresence>
        {activeDish && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-2.5 left-2.5 right-2.5 sm:left-auto sm:right-3 sm:bottom-3 sm:w-80 z-50 rounded-sm bg-[#141414]/96 backdrop-blur-md border border-[#C6A66B]/60 p-3 sm:p-3.5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2 mb-2.5">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#C6A66B] font-mono">
                  {activeDish.servingPosition.zoneLabel}
                </p>
                <p className="font-serif text-sm sm:text-base text-[#F5F0E8] truncate">
                  {activeDish.name}
                </p>
              </div>
              <span className="font-mono text-xs sm:text-sm text-[#E0C798] font-semibold shrink-0">
                ₹{activeDish.price * activeDish.quantity}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center border border-white/15 rounded-xs bg-[#1C1C1C]">
                <button
                  type="button"
                  aria-label={`Decrease ${activeDish.name} quantity`}
                  onClick={() => onUpdateQuantity(activeDish.id, -1)}
                  className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center text-[#F5F0E8] hover:text-[#C6A66B] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-2.5 font-mono text-xs text-[#F5F0E8] tabular-nums">
                  {activeDish.quantity}
                </span>
                <button
                  type="button"
                  aria-label={`Increase ${activeDish.name} quantity`}
                  onClick={() => onUpdateQuantity(activeDish.id, 1)}
                  className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center text-[#F5F0E8] hover:text-[#C6A66B] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onRemoveDish(activeDish.id)}
                className="min-h-[38px] px-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-red-300 hover:text-red-200 border border-red-500/35 bg-red-950/30 rounded-xs cursor-pointer transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
