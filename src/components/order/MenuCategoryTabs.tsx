import { OrderMenuCategory } from '../../types';

interface MenuCategoryTabsProps {
  categories: OrderMenuCategory[];
  selectedCategory: OrderMenuCategory | 'All';
  categoryCounts: Record<string, number>;
  onSelectCategory: (cat: OrderMenuCategory | 'All') => void;
}

export default function MenuCategoryTabs({
  categories,
  selectedCategory,
  categoryCounts,
  onSelectCategory,
}: MenuCategoryTabsProps) {
  const allTabs: Array<OrderMenuCategory | 'All'> = ['All', ...categories];

  return (
    <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2.5 scrollbar-none border-b border-[var(--border-gold)]">
      {allTabs.map((cat) => {
        const count = categoryCounts[cat] ?? 0;
        if (cat !== 'All' && count === 0) return null;
        const isActive = selectedCategory === cat;

        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory(cat)}
            className={`min-h-[42px] px-3 sm:px-3.5 py-2 text-[11px] sm:text-xs uppercase tracking-[0.12em] font-sans transition-all whitespace-nowrap cursor-pointer shrink-0 rounded-xs border ${
              isActive
                ? 'bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] border-[var(--btn-gold-bg)] font-semibold shadow-sm'
                : 'bg-[var(--bg-input-alt)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--accent-gold)]/45'
            }`}
          >
            <span>{cat}</span>
            <span className={`ml-1.5 font-mono text-[10px] ${isActive ? 'opacity-80' : 'opacity-65'}`}>
              ({count})
            </span>
          </button>
        );
      })}
    </div>
  );
}
