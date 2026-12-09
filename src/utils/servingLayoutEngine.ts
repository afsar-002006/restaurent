import {
  CulturalCuisineId,
  CulturalDish,
  DishSizeTier,
  PlacedDishSelection,
  PlacementRole,
  ServingPosition,
} from '../types';
import { CULTURAL_CUISINES } from '../data/culturalOrderData';

interface ZoneAnchor {
  x: number;
  y: number;
  zoneLabel: string;
  rotation?: number;
}

const SIZE_PCT_MAP: Record<DishSizeTier, number> = {
  lg: 23.5,
  md: 17.5,
  sm: 13.5,
};

// Default Tamil Nadu / Kerala / Andhra Banana Leaf anchors matching traditional Virundhu arrangement
const LEAF_ANCHORS: Record<PlacementRole, ZoneAnchor[]> = {
  main_meals: [
    { x: 35, y: 56, zoneLabel: 'Centre-Left Meals', rotation: -2 },
    { x: 46, y: 57, zoneLabel: 'Centre Leaf', rotation: 1 },
    { x: 33, y: 44, zoneLabel: 'Mid-Left', rotation: -3 },
  ],
  biryani: [
    { x: 63, y: 55, zoneLabel: 'Centre-Right Biryani', rotation: 2 },
    { x: 52, y: 56, zoneLabel: 'Centre Leaf', rotation: -1 },
    { x: 65, y: 42, zoneLabel: 'Mid-Right', rotation: 3 },
  ],
  starter: [
    { x: 48, y: 29, zoneLabel: 'Upper Centre', rotation: -2 },
    { x: 34, y: 29, zoneLabel: 'Upper Left-Mid', rotation: 2 },
    { x: 62, y: 29, zoneLabel: 'Upper Right-Mid', rotation: -1 },
    { x: 23, y: 39, zoneLabel: 'Upper Left Wing', rotation: 3 },
    { x: 75, y: 39, zoneLabel: 'Upper Right Wing', rotation: -2 },
  ],
  side_poriyal: [
    { x: 23, y: 29, zoneLabel: 'Upper Left Corner', rotation: -3 },
    { x: 74, y: 29, zoneLabel: 'Upper Right Corner', rotation: 3 },
    { x: 36, y: 25, zoneLabel: 'Upper Edge Left', rotation: 1 },
    { x: 61, y: 25, zoneLabel: 'Upper Edge Right', rotation: -2 },
  ],
  appalam: [
    { x: 18, y: 56, zoneLabel: 'Left Side Crisp', rotation: -6 },
    { x: 81, y: 52, zoneLabel: 'Right Side Crisp', rotation: 5 },
    { x: 23, y: 72, zoneLabel: 'Lower Left Side', rotation: -4 },
  ],
  payasam: [
    { x: 77, y: 72, zoneLabel: 'Lower Right Corner', rotation: 2 },
    { x: 23, y: 73, zoneLabel: 'Lower Left Corner', rotation: -2 },
    { x: 64, y: 75, zoneLabel: 'Lower Right-Mid', rotation: 1 },
  ],
  dessert: [
    { x: 64, y: 75, zoneLabel: 'Lower Sweet Zone', rotation: 2 },
    { x: 37, y: 75, zoneLabel: 'Lower Left Sweet', rotation: -2 },
    { x: 77, y: 72, zoneLabel: 'Lower Right Corner', rotation: 1 },
    { x: 50, y: 76, zoneLabel: 'Lower Centre', rotation: 0 },
  ],
  beverage: [
    { x: 88, y: 22, zoneLabel: 'Upper Right Coaster', rotation: 0 },
    { x: 12, y: 22, zoneLabel: 'Upper Left Coaster', rotation: 0 },
    { x: 88, y: 78, zoneLabel: 'Lower Right Coaster', rotation: 0 },
  ],
};

// North Indian Thali katori arc & centre bread/biryani anchors
const THALI_ANCHORS: Record<PlacementRole, ZoneAnchor[]> = {
  main_meals: [
    { x: 37, y: 60, zoneLabel: 'Centre-Left Naan & Dal', rotation: -3 },
    { x: 49, y: 60, zoneLabel: 'Centre Thali', rotation: 1 },
  ],
  biryani: [
    { x: 63, y: 58, zoneLabel: 'Centre-Right Shahi Pulao', rotation: 2 },
    { x: 38, y: 58, zoneLabel: 'Centre-Left Thali', rotation: -2 },
  ],
  starter: [
    { x: 49, y: 24, zoneLabel: 'Top Katori', rotation: 0 },
    { x: 33, y: 29, zoneLabel: 'Upper Left Katori', rotation: -2 },
    { x: 65, y: 29, zoneLabel: 'Upper Right Katori', rotation: 2 },
    { x: 24, y: 44, zoneLabel: 'Left Rim Katori', rotation: 0 },
  ],
  side_poriyal: [
    { x: 25, y: 42, zoneLabel: 'Left Katori', rotation: 0 },
    { x: 75, y: 42, zoneLabel: 'Right Katori', rotation: 0 },
    { x: 34, y: 28, zoneLabel: 'Upper Left Katori', rotation: 0 },
  ],
  appalam: [
    { x: 22, y: 62, zoneLabel: 'Papad & Raita Edge', rotation: -4 },
    { x: 77, y: 60, zoneLabel: 'Right Thali Edge', rotation: 4 },
  ],
  payasam: [
    { x: 74, y: 40, zoneLabel: 'Sweet Katori', rotation: 0 },
    { x: 67, y: 75, zoneLabel: 'Lower Right Katori', rotation: 0 },
  ],
  dessert: [
    { x: 66, y: 75, zoneLabel: 'Lower Sweet Katori', rotation: 0 },
    { x: 35, y: 76, zoneLabel: 'Lower Left Katori', rotation: 0 },
  ],
  beverage: [
    { x: 88, y: 22, zoneLabel: 'Kulhad Coaster', rotation: 0 },
    { x: 12, y: 22, zoneLabel: 'Left Coaster', rotation: 0 },
    { x: 88, y: 78, zoneLabel: 'Lower Coaster', rotation: 0 },
  ],
};

// Japanese / Italian / Chinese / Middle Eastern balanced serving table anchors
const TABLE_ANCHORS: Record<PlacementRole, ZoneAnchor[]> = {
  main_meals: [
    { x: 35, y: 55, zoneLabel: 'Main Bowl Left', rotation: 0 },
    { x: 49, y: 54, zoneLabel: 'Centre Platter', rotation: 0 },
  ],
  biryani: [
    { x: 64, y: 55, zoneLabel: 'Right Signature Dish', rotation: 1 },
    { x: 36, y: 54, zoneLabel: 'Left Signature Dish', rotation: -1 },
  ],
  starter: [
    { x: 49, y: 27, zoneLabel: 'Upper Centre Plate', rotation: 0 },
    { x: 28, y: 28, zoneLabel: 'Upper Left Plate', rotation: -2 },
    { x: 70, y: 28, zoneLabel: 'Upper Right Plate', rotation: 2 },
    { x: 20, y: 52, zoneLabel: 'Left Side Dish', rotation: -2 },
  ],
  side_poriyal: [
    { x: 24, y: 27, zoneLabel: 'Upper Left Side', rotation: -2 },
    { x: 74, y: 27, zoneLabel: 'Upper Right Side', rotation: 2 },
    { x: 50, y: 26, zoneLabel: 'Top Centre Side', rotation: 0 },
  ],
  appalam: [
    { x: 18, y: 68, zoneLabel: 'Left Side Board', rotation: -3 },
    { x: 81, y: 50, zoneLabel: 'Right Side Board', rotation: 3 },
  ],
  payasam: [
    { x: 76, y: 74, zoneLabel: 'Lower Right Sweet', rotation: 0 },
    { x: 25, y: 75, zoneLabel: 'Lower Left Sweet', rotation: 0 },
  ],
  dessert: [
    { x: 64, y: 76, zoneLabel: 'Lower Dessert Plate', rotation: 0 },
    { x: 38, y: 76, zoneLabel: 'Lower Left Dessert', rotation: 0 },
  ],
  beverage: [
    { x: 87, y: 22, zoneLabel: 'Beverage Coaster', rotation: 0 },
    { x: 13, y: 22, zoneLabel: 'Left Beverage Coaster', rotation: 0 },
    { x: 87, y: 78, zoneLabel: 'Lower Coaster', rotation: 0 },
  ],
};

function getAnchorsForCuisine(cuisine: CulturalCuisineId): Record<PlacementRole, ZoneAnchor[]> {
  if (cuisine === 'north_indian') return THALI_ANCHORS;
  if (cuisine === 'south_indian' || cuisine === 'kerala' || cuisine === 'andhra') return LEAF_ANCHORS;
  return TABLE_ANCHORS;
}

function isInsideServingBoundary(
  x: number,
  y: number,
  widthPct: number,
  cuisine: CulturalCuisineId,
  role: PlacementRole
): boolean {
  // Beverages rest on edge coasters adjacent to the leaf/thali
  if (role === 'beverage') {
    return x >= 9 && x <= 91 && y >= 15 && y <= 85;
  }

  const half = widthPct * 0.45;
  if (cuisine === 'north_indian' || cuisine === 'middle_eastern_platter' as string || cuisine === 'middle_eastern') {
    const dx = x - 50;
    const dy = (y - 51) * 1.12;
    return Math.hypot(dx, dy) + half * 0.65 <= 42;
  }

  if (cuisine === 'south_indian' || cuisine === 'kerala' || cuisine === 'andhra') {
    // Botanical banana leaf ellipse interior
    const nx = (x - 50) / 39;
    const ny = (y - 51) / 36;
    return nx * nx + ny * ny <= 1.04;
  }

  // Rounded table / tray bounds
  return x - half * 0.5 >= 10 && x + half * 0.5 <= 90 && y - half * 0.5 >= 15 && y + half * 0.5 <= 85;
}

export function hasCollision(
  x: number,
  y: number,
  widthPct: number,
  existingItems: PlacedDishSelection[]
): boolean {
  const radiusA = widthPct * 0.48;
  for (const item of existingItems) {
    const radiusB = item.servingPosition.widthPct * 0.48;
    const dx = x - item.servingPosition.x;
    // Scale Y slightly for ~16:11 canvas aspect ratio so visual circular distance is accurate
    const dy = (y - item.servingPosition.y) * 0.72;
    const dist = Math.hypot(dx, dy);
    const minAllowed = (radiusA + radiusB) * 0.96;
    if (dist < minAllowed) {
      return true;
    }
  }
  return false;
}

export function findAvailableServingPosition(
  dish: CulturalDish,
  existingItems: PlacedDishSelection[],
  cuisine: CulturalCuisineId
): ServingPosition | null {
  const cuisineMeta = CULTURAL_CUISINES.find((c) => c.id === cuisine);
  const maxItems = cuisineMeta?.maxItemsPerSurface ?? 9;

  if (existingItems.length >= maxItems) {
    return null;
  }

  const widthPct = SIZE_PCT_MAP[dish.sizeTier];
  const anchors = getAnchorsForCuisine(cuisine);

  // 1. Try preferred anchors for this dish's placementRole
  const roleCandidates = anchors[dish.placementRole] ?? [];
  for (const candidate of roleCandidates) {
    if (
      isInsideServingBoundary(candidate.x, candidate.y, widthPct, cuisine, dish.placementRole) &&
      !hasCollision(candidate.x, candidate.y, widthPct, existingItems)
    ) {
      return {
        x: candidate.x,
        y: candidate.y,
        widthPct,
        rotation: candidate.rotation ?? 0,
        zIndex: existingItems.length + 10,
        zoneLabel: candidate.zoneLabel,
      };
    }
  }

  // 2. Try cross-role open slots if the primary role's zone is full
  const fallbackRoles: PlacementRole[] = [
    'starter',
    'side_poriyal',
    'dessert',
    'appalam',
    'biryani',
    'main_meals',
    'payasam',
    'beverage',
  ];

  for (const role of fallbackRoles) {
    for (const candidate of anchors[role]) {
      if (
        isInsideServingBoundary(candidate.x, candidate.y, widthPct, cuisine, dish.placementRole) &&
        !hasCollision(candidate.x, candidate.y, widthPct, existingItems)
      ) {
        return {
          x: candidate.x,
          y: candidate.y,
          widthPct,
          rotation: candidate.rotation ?? 0,
          zIndex: existingItems.length + 10,
          zoneLabel: candidate.zoneLabel,
        };
      }
    }
  }

  // 3. Fine adaptive scan across the serving surface before declaring it crowded
  const stepX = 6;
  const stepY = 7;
  for (let y = 24; y <= 78; y += stepY) {
    for (let x = 18; x <= 82; x += stepX) {
      if (
        isInsideServingBoundary(x, y, widthPct, cuisine, dish.placementRole) &&
        !hasCollision(x, y, widthPct, existingItems)
      ) {
        return {
          x,
          y,
          widthPct,
          rotation: ((x + y) % 5) - 2,
          zIndex: existingItems.length + 10,
          zoneLabel: 'Custom Serving Spot',
        };
      }
    }
  }

  return null;
}
