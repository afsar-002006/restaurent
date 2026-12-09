import { AlertTriangle, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CulturalCuisineMeta } from '../../data/culturalOrderData';
import { ServingSurface } from '../../types';
import CuisineServingLayout from './CuisineServingLayout';
import FoodPlacementLayer from './FoodPlacementLayer';

interface TraditionalServingCanvasProps {
  cuisine: CulturalCuisineMeta;
  surfaces: ServingSurface[];
  activeSurfaceIndex: number;
  activeDishId: string | null;
  highlightedDishId: string | null;
  crowdedNotice: { dishName: string } | null;
  onSelectSurface: (index: number) => void;
  onAddNewSurface: () => void;
  onClearActiveSurface: () => void;
  onSelectDish: (dishId: string | null) => void;
  onUpdateQuantity: (surfaceId: string, dishId: string, delta: number) => void;
  onRemoveDish: (surfaceId: string, dishId: string) => void;
  onDismissCrowdedNotice: () => void;
}

export default function TraditionalServingCanvas({
  cuisine,
  surfaces,
  activeSurfaceIndex,
  activeDishId,
  highlightedDishId,
  crowdedNotice,
  onSelectSurface,
  onAddNewSurface,
  onClearActiveSurface,
  onSelectDish,
  onUpdateQuantity,
  onRemoveDish,
  onDismissCrowdedNotice,
}: TraditionalServingCanvasProps) {
  const activeSurface = surfaces[activeSurfaceIndex] || surfaces[0];
  const items = activeSurface?.items ?? [];

  return (
    <div className="rounded-sm bg-[var(--bg-surface)] border border-[var(--border-gold)] shadow-2xl overflow-hidden theme-transition">
      {/* Canvas Header & Multi-Leaf Tabs */}
      <div className="p-4 sm:p-5 border-b border-[var(--border-faint)] flex flex-col gap-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--accent-gold-text)] font-display-luxury mb-1">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{cuisine.shortName} Serving Presentation</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl text-[var(--text-primary)] leading-snug">
              {cuisine.servingTitle}
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {cuisine.servingSubtitle}
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearActiveSurface}
              className="min-h-[38px] px-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-xs cursor-pointer transition-colors shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear {cuisine.surfaceNoun}</span>
            </button>
          )}
        </div>

        {/* Multiple Serving Surfaces Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none">
          {surfaces.map((surface, idx) => {
            const isActive = idx === activeSurfaceIndex;
            const totalUnits = surface.items.reduce((sum, item) => sum + item.quantity, 0);
            return (
              <button
                key={surface.id}
                type="button"
                onClick={() => onSelectSurface(idx)}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-sans tracking-wider uppercase rounded-xs border transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] border-[var(--btn-gold-bg)] font-semibold'
                    : 'bg-[var(--bg-input-alt)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/50'
                }`}
              >
                {surface.label} ({totalUnits})
              </button>
            );
          })}

          <button
            type="button"
            onClick={onAddNewSurface}
            className="min-h-[36px] px-3 py-1.5 text-xs font-sans tracking-wider uppercase rounded-xs border border-dashed border-[var(--border-gold)] text-[var(--accent-gold-text)] hover:bg-[#C6A66B]/10 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New {cuisine.surfaceNoun}</span>
          </button>
        </div>
      </div>

      {/* Crowded Surface Notice Banner */}
      <AnimatePresence>
        {crowdedNotice && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-amber-950/55 border-b border-amber-500/40 px-4 py-3 text-xs text-amber-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          >
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                Your current <strong>{cuisine.surfaceNoun}</strong> is comfortably full. Add a fresh {cuisine.surfaceNoun.toLowerCase()} to place <strong>{crowdedNotice.dishName}</strong> without overlapping dishes.
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onAddNewSurface}
                className="min-h-[36px] px-3 py-1.5 bg-[#C6A66B] text-[#111111] font-semibold uppercase tracking-wider rounded-xs cursor-pointer"
              >
                + Add Fresh {cuisine.surfaceNoun}
              </button>
              <button
                type="button"
                onClick={onDismissCrowdedNotice}
                className="min-h-[36px] px-2.5 py-1.5 text-amber-200 hover:text-white cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Serving Canvas (16:11 responsive aspect ratio across mobile & desktop) */}
      <div className="relative w-full aspect-[16/11] bg-[#0D0D0D] overflow-hidden">
        <CuisineServingLayout cuisine={cuisine} isEmpty={items.length === 0} />

        <FoodPlacementLayer
          items={items}
          activeDishId={activeDishId}
          highlightedDishId={highlightedDishId}
          onSelectDish={onSelectDish}
          onUpdateQuantity={(dishId, delta) =>
            onUpdateQuantity(activeSurface.id, dishId, delta)
          }
          onRemoveDish={(dishId) => onRemoveDish(activeSurface.id, dishId)}
        />
      </div>

      {/* Canvas Footer Legend */}
      <div className="px-4 py-3 bg-[var(--bg-surface-alt)] border-t border-[var(--border-faint)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span>
          {items.length === 0
            ? cuisine.tagline
            : `${items.length} dish ${items.length === 1 ? 'type' : 'types'} arranged · Tap any dish on the ${cuisine.surfaceNoun.toLowerCase()} to edit quantity or remove`}
        </span>
        <span className="font-mono text-[11px] text-[var(--accent-gold-text)]">
          Capacity: {items.length}/{cuisine.maxItemsPerSurface} slots
        </span>
      </div>
    </div>
  );
}
