import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  MessageSquare,
  Search,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  CULTURAL_CUISINES,
  CULTURAL_DISHES,
  ORDER_MENU_CATEGORIES,
} from '../data/culturalOrderData';
import { RESTAURANT_INFO } from '../data/restaurantData';
import {
  CulturalCuisineId,
  CulturalDish,
  CulturalOrderSubmission,
  OrderMenuCategory,
  PlacedDishSelection,
  ServingSurface,
} from '../types';
import { findAvailableServingPosition } from '../utils/servingLayoutEngine';
import { useTheme } from '../context/ThemeContext';
import TraditionalServingCanvas from '../components/order/TraditionalServingCanvas';
import MenuCategoryTabs from '../components/order/MenuCategoryTabs';
import DishSelectionCard from '../components/order/DishSelectionCard';
import LiveOrderSummary from '../components/order/LiveOrderSummary';

const STORAGE_FEAST_KEY = 'aurelia_cultural_feast_v1';
const STORAGE_ORDERS_KEY = 'aurelia_cultural_orders_v1';

type FeastStateByCuisine = Record<CulturalCuisineId, ServingSurface[]>;

function createDefaultFeastState(): FeastStateByCuisine {
  const initial = {} as FeastStateByCuisine;
  for (const c of CULTURAL_CUISINES) {
    initial[c.id] = [
      {
        id: `${c.id}-surface-1`,
        label: `${c.surfaceNoun} 1`,
        cuisine: c.id,
        items: [],
      },
    ];
  }
  return initial;
}

export default function CulturalOrderPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isLight } = useTheme();

  const initialCuisineParam = searchParams.get('cuisine') as CulturalCuisineId | null;
  const validCuisine = CULTURAL_CUISINES.some((c) => c.id === initialCuisineParam)
    ? (initialCuisineParam as CulturalCuisineId)
    : 'south_indian';

  const [selectedCuisineId, setSelectedCuisineId] = useState<CulturalCuisineId>(validCuisine);
  const [selectedCategory, setSelectedCategory] = useState<OrderMenuCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'veg' | 'non-veg'>('all');

  const [feastByCuisine, setFeastByCuisine] = useState<FeastStateByCuisine>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_FEAST_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<FeastStateByCuisine>;
        const defaults = createDefaultFeastState();
        for (const c of CULTURAL_CUISINES) {
          if (Array.isArray(parsed[c.id]) && parsed[c.id]!.length > 0) {
            defaults[c.id] = parsed[c.id]!;
          }
        }
        return defaults;
      }
    } catch {
      // ignore storage errors
    }
    return createDefaultFeastState();
  });

  const [activeSurfaceIndex, setActiveSurfaceIndex] = useState(0);
  const [activeDishId, setActiveDishId] = useState<string | null>(null);
  const [highlightedDishId, setHighlightedDishId] = useState<string | null>(null);
  const [crowdedNotice, setCrowdedNotice] = useState<{ dish: CulturalDish } | null>(null);

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<CulturalOrderSubmission | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [diningMode, setDiningMode] = useState<'Dine-In' | 'Takeaway' | 'Delivery'>('Dine-In');
  const [tableOrAddress, setTableOrAddress] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_FEAST_KEY, JSON.stringify(feastByCuisine));
    } catch {
      // ignore quota errors
    }
  }, [feastByCuisine]);

  useEffect(() => {
    const param = searchParams.get('cuisine') as CulturalCuisineId | null;
    if (param && CULTURAL_CUISINES.some((c) => c.id === param)) {
      setSelectedCuisineId(param);
    }
  }, [searchParams]);

  const currentCuisine = useMemo(
    () => CULTURAL_CUISINES.find((c) => c.id === selectedCuisineId) || CULTURAL_CUISINES[0],
    [selectedCuisineId]
  );

  const surfaces = feastByCuisine[selectedCuisineId] || [];
  const safeSurfaceIndex = Math.min(activeSurfaceIndex, Math.max(0, surfaces.length - 1));
  const activeSurface = surfaces[safeSurfaceIndex] || surfaces[0];

  const allSelectedItems = useMemo(
    () => surfaces.flatMap((s) => s.items),
    [surfaces]
  );

  const surfaceLabels = useMemo(() => {
    const map: Record<string, string> = {};
    for (const s of surfaces) {
      map[s.id] = s.label;
    }
    return map;
  }, [surfaces]);

  const quantityMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of allSelectedItems) {
      map[item.id] = (map[item.id] || 0) + item.quantity;
    }
    return map;
  }, [allSelectedItems]);

  const cuisineDishes = useMemo(
    () => CULTURAL_DISHES.filter((d) => d.cuisine === selectedCuisineId),
    [selectedCuisineId]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: cuisineDishes.length };
    for (const cat of ORDER_MENU_CATEGORIES) {
      counts[cat] = cuisineDishes.filter((d) => d.menuCategory === cat).length;
    }
    return counts;
  }, [cuisineDishes]);

  const filteredDishes = useMemo(() => {
    return cuisineDishes.filter((dish) => {
      const matchCat = selectedCategory === 'All' || dish.menuCategory === selectedCategory;
      const matchDiet =
        dietaryFilter === 'all' ||
        (dietaryFilter === 'veg' && dish.isVeg) ||
        (dietaryFilter === 'non-veg' && !dish.isVeg);
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        dish.menuCategory.toLowerCase().includes(q);
      return matchCat && matchDiet && matchSearch;
    });
  }, [cuisineDishes, selectedCategory, dietaryFilter, searchQuery]);

  const subtotal = allSelectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;
  const totalItemCount = allSelectedItems.reduce((sum, item) => sum + item.quantity, 0);

  const triggerHighlight = (dishId: string) => {
    setHighlightedDishId(dishId);
    window.setTimeout(() => {
      setHighlightedDishId((prev) => (prev === dishId ? null : prev));
    }, 750);
  };

  const handleSelectCuisine = (id: CulturalCuisineId) => {
    setSelectedCuisineId(id);
    setSelectedCategory('All');
    setSearchQuery('');
    setDietaryFilter('all');
    setActiveSurfaceIndex(0);
    setActiveDishId(null);
    setCrowdedNotice(null);
    setSearchParams({ cuisine: id }, { replace: true });
  };

  const handleAddToLeaf = (dish: CulturalDish) => {
    setCrowdedNotice(null);

    // 1. Check if dish already exists on ANY surface for this cuisine -> increment quantity instead of duplicating
    const existingSurfaceIdx = surfaces.findIndex((s) =>
      s.items.some((i) => i.id === dish.id)
    );

    if (existingSurfaceIdx !== -1) {
      setFeastByCuisine((prev) => {
        const list = prev[selectedCuisineId].map((s, idx) =>
          idx !== existingSurfaceIdx
            ? s
            : {
                ...s,
                items: s.items.map((item) =>
                  item.id === dish.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                ),
              }
        );
        return { ...prev, [selectedCuisineId]: list };
      });
      setActiveSurfaceIndex(existingSurfaceIdx);
      triggerHighlight(dish.id);
      return;
    }

    // 2. Find dynamic non-overlapping position on active surface
    const targetSurface = surfaces[safeSurfaceIndex];
    const pos = findAvailableServingPosition(dish, targetSurface.items, selectedCuisineId);

    if (pos) {
      const newSelection: PlacedDishSelection = {
        id: dish.id,
        name: dish.name,
        regionalName: dish.regionalName,
        image: dish.image,
        price: dish.price,
        quantity: 1,
        servingPosition: pos,
        cuisine: dish.cuisine,
        menuCategory: dish.menuCategory,
        placementRole: dish.placementRole,
        sizeTier: dish.sizeTier,
        surfaceId: targetSurface.id,
        isVeg: dish.isVeg,
        vesselLabel: dish.vesselLabel,
      };

      setFeastByCuisine((prev) => ({
        ...prev,
        [selectedCuisineId]: prev[selectedCuisineId].map((s) =>
          s.id === targetSurface.id ? { ...s, items: [...s.items, newSelection] } : s
        ),
      }));
      triggerHighlight(dish.id);
      return;
    }

    // 3. If active surface is crowded, show clear prompt & offer a fresh leaf/plate
    setCrowdedNotice({ dish });
  };

  const handleAddNewSurface = () => {
    const nextNumber = surfaces.length + 1;
    const newSurfaceId = `${selectedCuisineId}-surface-${Date.now()}`;
    const pendingDish = crowdedNotice?.dish || null;

    let initialItems: PlacedDishSelection[] = [];
    if (pendingDish) {
      const pos = findAvailableServingPosition(pendingDish, [], selectedCuisineId);
      if (pos) {
        initialItems = [
          {
            id: pendingDish.id,
            name: pendingDish.name,
            regionalName: pendingDish.regionalName,
            image: pendingDish.image,
            price: pendingDish.price,
            quantity: 1,
            servingPosition: pos,
            cuisine: pendingDish.cuisine,
            menuCategory: pendingDish.menuCategory,
            placementRole: pendingDish.placementRole,
            sizeTier: pendingDish.sizeTier,
            surfaceId: newSurfaceId,
            isVeg: pendingDish.isVeg,
            vesselLabel: pendingDish.vesselLabel,
          },
        ];
      }
    }

    setFeastByCuisine((prev) => ({
      ...prev,
      [selectedCuisineId]: [
        ...prev[selectedCuisineId],
        {
          id: newSurfaceId,
          label: `${currentCuisine.surfaceNoun} ${nextNumber}`,
          cuisine: selectedCuisineId,
          items: initialItems,
        },
      ],
    }));

    setActiveSurfaceIndex(surfaces.length);
    setCrowdedNotice(null);
    if (pendingDish) {
      triggerHighlight(pendingDish.id);
    }
  };

  const handleClearActiveSurface = () => {
    if (!activeSurface) return;
    setFeastByCuisine((prev) => ({
      ...prev,
      [selectedCuisineId]: prev[selectedCuisineId].map((s) =>
        s.id === activeSurface.id ? { ...s, items: [] } : s
      ),
    }));
    setActiveDishId(null);
    setCrowdedNotice(null);
  };

  const handleUpdateQuantity = (surfaceId: string, dishId: string, delta: number) => {
    setFeastByCuisine((prev) => ({
      ...prev,
      [selectedCuisineId]: prev[selectedCuisineId].map((s) => {
        if (s.id !== surfaceId) return s;
        return {
          ...s,
          items: s.items
            .map((item) =>
              item.id === dishId
                ? { ...item, quantity: item.quantity + delta }
                : item
            )
            .filter((item) => item.quantity > 0),
        };
      }),
    }));

    const targetItem = allSelectedItems.find((i) => i.id === dishId);
    if (targetItem && targetItem.quantity + delta <= 0 && activeDishId === dishId) {
      setActiveDishId(null);
    }
  };

  const handleUpdateQuantityFromMenu = (dishId: string, delta: number) => {
    const ownerSurface = surfaces.find((s) => s.items.some((i) => i.id === dishId));
    if (!ownerSurface) return;
    handleUpdateQuantity(ownerSurface.id, dishId, delta);
  };

  const handleRemoveDish = (surfaceId: string, dishId: string) => {
    setFeastByCuisine((prev) => ({
      ...prev,
      [selectedCuisineId]: prev[selectedCuisineId].map((s) =>
        s.id === surfaceId
          ? { ...s, items: s.items.filter((item) => item.id !== dishId) }
          : s
      ),
    }));
    if (activeDishId === dishId) {
      setActiveDishId(null);
    }
    setCrowdedNotice(null);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (allSelectedItems.length === 0) return;
    setIsSubmitting(true);

    window.setTimeout(() => {
      const ref = `AUR-FST-${Math.floor(100000 + Math.random() * 900000)}`;
      const submission: CulturalOrderSubmission = {
        orderReference: ref,
        cuisine: selectedCuisineId,
        cuisineLabel: currentCuisine.name,
        customerName: customerName.trim(),
        phone: phone.trim(),
        diningMode,
        tableOrAddress: tableOrAddress.trim() || 'Teynampet Grand Pavilion',
        specialNotes: specialNotes.trim(),
        items: allSelectedItems,
        surfaceCount: surfaces.filter((s) => s.items.length > 0).length || 1,
        subtotal,
        gst,
        total,
        createdAt: new Date().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      };

      try {
        const existingRaw = window.localStorage.getItem(STORAGE_ORDERS_KEY);
        const existing: CulturalOrderSubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
        window.localStorage.setItem(
          STORAGE_ORDERS_KEY,
          JSON.stringify([submission, ...existing].slice(0, 10))
        );
      } catch {
        // ignore storage errors
      }

      // Reset current cuisine surfaces after placing order
      setFeastByCuisine((prev) => ({
        ...prev,
        [selectedCuisineId]: [
          {
            id: `${selectedCuisineId}-surface-${Date.now()}`,
            label: `${currentCuisine.surfaceNoun} 1`,
            cuisine: selectedCuisineId,
            items: [],
          },
        ],
      }));

      setSubmittedOrder(submission);
      setCheckoutOpen(false);
      setIsSubmitting(false);
      setActiveSurfaceIndex(0);
      setActiveDishId(null);

      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: isLight
            ? ['#C6A66B', '#9E7D43', '#38251C', '#E0C798']
            : ['#C6A66B', '#E0C798', '#F5F0E8', '#9E7D43'],
        });
      } catch {
        // fallback
      }
    }, 550);
  };

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] pt-24 sm:pt-28 pb-28 lg:pb-20 theme-transition">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 mb-6 sm:mb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold-text)]" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[var(--accent-gold-text)] font-display-luxury">
                Interactive Cultural Dining · Teynampet, Chennai
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal text-[var(--text-primary)] tracking-wide">
              Build Your Traditional Feast
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-light leading-relaxed">
              Choose your culinary tradition, add multiple dishes directly onto the same serving surface, and arrange your authentic feast before ordering.
            </p>
          </div>
        </div>
      </div>

      {/* 8 Cultural Serving System Switcher */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 mb-6 sm:mb-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2.5 scrollbar-none border-b border-[var(--border-gold)]">
          {CULTURAL_CUISINES.map((c) => {
            const isActive = c.id === selectedCuisineId;
            const countOnCuisine = (feastByCuisine[c.id] || []).reduce(
              (acc, s) => acc + s.items.reduce((sum, i) => sum + i.quantity, 0),
              0
            );
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSelectCuisine(c.id)}
                className={`min-h-[44px] px-3.5 sm:px-4 py-2 text-xs uppercase tracking-[0.14em] font-sans transition-all whitespace-nowrap cursor-pointer shrink-0 rounded-xs border inline-flex items-center gap-2 ${
                  isActive
                    ? 'bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] border-[var(--btn-gold-bg)] font-semibold shadow-md'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/50 hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{c.shortName}</span>
                {countOnCuisine > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                      isActive
                        ? 'bg-[#111111] text-[#E0C798]'
                        : 'bg-[#C6A66B] text-[#111111]'
                    }`}
                  >
                    {countOnCuisine}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Order Confirmation View or Main Two-Column Feast Builder */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        {submittedOrder ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl mx-auto rounded-sm bg-[var(--bg-surface)] border border-[var(--accent-gold)] p-6 sm:p-10 shadow-2xl space-y-6"
          >
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#C6A66B]/15 border border-[var(--accent-gold)] flex items-center justify-center mx-auto text-[var(--accent-gold-text)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <span className="text-xs uppercase tracking-[0.25em] text-[var(--accent-gold-text)] font-display-luxury block">
                Cultural Feast Order Confirmed
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[var(--text-primary)]">
                Vanakkam, {submittedOrder.customerName}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mx-auto">
                Your {submittedOrder.cuisineLabel} feast ({submittedOrder.surfaceCount} serving{' '}
                {submittedOrder.surfaceCount > 1 ? 'surfaces' : 'surface'}) has been sent to our master kitchen at Teynampet, Chennai.
              </p>
            </div>

            <div className="rounded-sm bg-[var(--bg-primary)] border border-[var(--border-subtle)] p-4 sm:p-6 space-y-4 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-muted)]">Order Reference</span>
                <span className="font-mono text-sm font-bold text-[var(--accent-gold-text)]">
                  {submittedOrder.orderReference}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-[var(--text-muted)] block">Mode</span>
                  <span className="text-[var(--text-primary)] font-medium">{submittedOrder.diningMode}</span>
                </div>
                <div>
                  <span className="text-[var(--text-muted)] block">Phone</span>
                  <span className="text-[var(--text-primary)] font-medium">+91 {submittedOrder.phone}</span>
                </div>
                <div>
                  <span className="text-[var(--text-muted)] block">Placed At</span>
                  <span className="text-[var(--text-primary)] font-medium">{submittedOrder.createdAt}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold-text)] font-display-luxury">
                  Ordered Dishes
                </p>
                {submittedOrder.items.map((item) => (
                  <div
                    key={`${item.surfaceId}-${item.id}`}
                    className="flex items-center justify-between gap-3 py-1.5 border-b border-[var(--border-faint)] last:border-b-0"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-8 h-8 rounded-full object-cover border border-[var(--border-gold)] shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[var(--text-primary)] font-medium truncate">
                          {item.name} × {item.quantity}
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          {item.servingPosition.zoneLabel}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[var(--text-primary)] shrink-0">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-1 text-xs">
                <div className="flex justify-between text-[var(--text-muted)]">
                  <span>Subtotal</span>
                  <span className="font-mono">₹{submittedOrder.subtotal}</span>
                </div>
                <div className="flex justify-between text-[var(--text-muted)]">
                  <span>GST (5%)</span>
                  <span className="font-mono">₹{submittedOrder.gst}</span>
                </div>
                <div className="flex justify-between pt-2 text-sm font-semibold text-[var(--text-primary)]">
                  <span>Grand Total</span>
                  <span className="font-mono text-base text-[var(--accent-gold-text)]">
                    ₹{submittedOrder.total}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <a
                href={`https://wa.me/${RESTAURANT_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Aurelia Teynampet! Feast Order ${submittedOrder.orderReference} (${submittedOrder.cuisineLabel}): ${submittedOrder.items
                    .map((i) => `${i.name} x${i.quantity}`)
                    .join(', ')}. Total: ₹${submittedOrder.total}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 py-3.5 bg-[#25D366] text-[#0B0C0E] text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 hover:bg-[#20ba5a] transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send Order via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setSubmittedOrder(null)}
                className="min-h-[48px] px-6 py-3.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer transition-colors"
              >
                Build Another Feast
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* LEFT SIDE: Interactive Traditional Serving Surface (Sticky on Desktop) */}
            <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
              <TraditionalServingCanvas
                cuisine={currentCuisine}
                surfaces={surfaces}
                activeSurfaceIndex={safeSurfaceIndex}
                activeDishId={activeDishId}
                highlightedDishId={highlightedDishId}
                crowdedNotice={crowdedNotice ? { dishName: crowdedNotice.dish.name } : null}
                onSelectSurface={(idx) => {
                  setActiveSurfaceIndex(idx);
                  setActiveDishId(null);
                  setCrowdedNotice(null);
                }}
                onAddNewSurface={handleAddNewSurface}
                onClearActiveSurface={handleClearActiveSurface}
                onSelectDish={setActiveDishId}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveDish={handleRemoveDish}
                onDismissCrowdedNotice={() => setCrowdedNotice(null)}
              />
            </div>

            {/* RIGHT SIDE: Menu Categories, Search, Dish Cards & Live Order Summary */}
            <div className="lg:col-span-5 space-y-5">
              {/* Search & Dietary Bar */}
              <div className="p-3.5 sm:p-4 rounded-sm bg-[var(--bg-surface)] border border-[var(--border-gold)] space-y-3 shadow-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)] pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${currentCuisine.shortName} dishes...`}
                    className="w-full min-h-[44px] pl-9 pr-14 py-2 bg-[var(--bg-input-alt)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'veg', label: 'Pure Veg' },
                    { id: 'non-veg', label: 'Non-Veg' },
                  ].map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDietaryFilter(d.id as 'all' | 'veg' | 'non-veg')}
                      className={`min-h-[40px] px-2 text-[11px] uppercase tracking-wider border rounded-xs cursor-pointer transition-colors ${
                        dietaryFilter === d.id
                          ? 'bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] border-[var(--btn-gold-bg)] font-semibold'
                          : 'bg-[var(--bg-input-alt)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/45'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Menu Category Tabs */}
              <MenuCategoryTabs
                categories={ORDER_MENU_CATEGORIES}
                selectedCategory={selectedCategory}
                categoryCounts={categoryCounts}
                onSelectCategory={setSelectedCategory}
              />

              {/* Dish Selection Cards (2-column grid on mobile & sm+) */}
              {filteredDishes.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {filteredDishes.map((dish) => (
                    <DishSelectionCard
                      key={dish.id}
                      dish={dish}
                      actionLabel={currentCuisine.actionLabel}
                      quantityOnLeaf={quantityMap[dish.id] || 0}
                      onAddToLeaf={handleAddToLeaf}
                      onUpdateQuantity={handleUpdateQuantityFromMenu}
                    />
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center rounded-sm bg-[var(--bg-surface)] border border-[var(--border-faint)] space-y-3">
                  <p className="font-serif text-lg text-[var(--text-primary)]">
                    No matching dishes in this category
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchQuery('');
                      setDietaryFilter('all');
                    }}
                    className="min-h-[44px] px-5 py-2 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Show All {currentCuisine.shortName} Dishes
                  </button>
                </div>
              )}

              {/* Live Order Summary & Selected Dish List */}
              <div id="live-order-summary">
                <LiveOrderSummary
                  cuisineName={currentCuisine.name}
                  surfaceNoun={currentCuisine.surfaceNoun}
                  items={allSelectedItems}
                  surfaceLabels={surfaceLabels}
                  surfaceCount={surfaces.length}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveDish={handleRemoveDish}
                  onOpenCheckout={() => setCheckoutOpen(true)}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Bottom Sticky Order Summary Bar (< lg) */}
      {!submittedOrder && (
        <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[var(--bg-primary)]/95 backdrop-blur-md border-t border-[var(--border-gold)] px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(0,0,0,0.4)]">
          <div className="max-w-lg mx-auto flex items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('live-order-summary')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="text-left min-h-[48px] px-2 flex flex-col justify-center cursor-pointer"
            >
              <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold-text)] font-mono">
                {totalItemCount} {totalItemCount === 1 ? 'dish' : 'dishes'} · {surfaces.length} {currentCuisine.surfaceNoun}
              </span>
              <span className="font-mono text-base font-bold text-[var(--text-primary)]">
                ₹{total} <span className="text-[10px] font-normal text-[var(--text-muted)]">(incl. GST)</span>
              </span>
            </button>

            <button
              type="button"
              disabled={allSelectedItems.length === 0}
              onClick={() => setCheckoutOpen(true)}
              className="min-h-[48px] px-5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-sans font-semibold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Place Order</span>
            </button>
          </div>
        </div>
      )}

      {/* Checkout / Confirm Order Modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--modal-backdrop)] backdrop-blur-md p-3 sm:p-6"
            onClick={() => setCheckoutOpen(false)}
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[var(--bg-surface)] border border-[var(--border-gold)] max-w-lg w-full max-h-[90svh] overflow-y-auto rounded-sm p-5 sm:p-8 shadow-2xl relative"
            >
              <button
                type="button"
                aria-label="Close checkout"
                onClick={() => setCheckoutOpen(false)}
                className="absolute top-3 right-3 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-[var(--bg-input-alt)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6 pr-10">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold-text)] font-display-luxury block mb-1">
                  Confirm Cultural Feast
                </span>
                <h3 className="font-serif text-2xl text-[var(--text-primary)]">
                  Complete Your Order
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  {totalItemCount} dishes across {surfaces.length} {currentCuisine.surfaceNoun}(s) · Total ₹{total}
                </p>
              </div>

              <form onSubmit={handleSubmitOrder} className="space-y-4">
                <div>
                  <label
                    htmlFor="order-customer-name"
                    className="block text-xs text-[var(--text-primary)] mb-1.5 font-medium"
                  >
                    Full Name *
                  </label>
                  <input
                    id="order-customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Afsar Ali"
                    className="w-full min-h-[44px] px-3 py-2 bg-[var(--bg-input)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-customer-phone"
                    className="block text-xs text-[var(--text-primary)] mb-1.5 font-medium"
                  >
                    Mobile Number (+91) *
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 bg-[var(--bg-input-addon)] border border-r-0 border-[var(--border-subtle)] text-xs text-[var(--accent-gold-text)] font-mono">
                      +91
                    </span>
                    <input
                      id="order-customer-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="76039 83557"
                      className="w-full min-h-[44px] px-3 py-2 bg-[var(--bg-input)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs text-[var(--text-primary)] mb-1.5 font-medium">
                    Service Preference
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Dine-In', 'Takeaway', 'Delivery'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setDiningMode(mode)}
                        className={`min-h-[44px] text-xs uppercase tracking-wider border rounded-xs cursor-pointer transition-colors ${
                          diningMode === mode
                            ? 'bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] border-[var(--btn-gold-bg)] font-semibold'
                            : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-table-address"
                    className="block text-xs text-[var(--text-primary)] mb-1.5 font-medium"
                  >
                    {diningMode === 'Delivery'
                      ? 'Chennai Delivery Address *'
                      : diningMode === 'Dine-In'
                        ? 'Table / Arrival Time (Optional)'
                        : 'Pickup Time (Optional)'}
                  </label>
                  <input
                    id="order-table-address"
                    type="text"
                    required={diningMode === 'Delivery'}
                    value={tableOrAddress}
                    onChange={(e) => setTableOrAddress(e.target.value)}
                    placeholder={
                      diningMode === 'Delivery'
                        ? 'Street, Teynampet, Chennai'
                        : 'e.g. Table 4 / 8:00 PM'
                    }
                    className="w-full min-h-[44px] px-3 py-2 bg-[var(--bg-input)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-xs text-[var(--text-primary)] mb-1.5 font-medium"
                  >
                    Kitchen Notes (Optional)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    placeholder="Spice preference, allergies, or extra ghee..."
                    className="w-full px-3 py-2 bg-[var(--bg-input)] border border-[var(--border-subtle)] text-base sm:text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] py-3.5 bg-[var(--btn-gold-bg)] text-[var(--btn-gold-text)] hover:bg-[var(--btn-gold-hover)] text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Placing Order...' : `Confirm & Place Order · ₹${total}`}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
