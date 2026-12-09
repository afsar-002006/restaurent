export type CuisineCategory =
  | 'south_indian'
  | 'north_indian'
  | 'arabian'
  | 'chinese'
  | 'italian'
  | 'continental'
  | 'tandoori_grill'
  | 'seafood'
  | 'desserts'
  | 'beverages';

export type CulturalCuisineId =
  | 'south_indian'
  | 'kerala'
  | 'north_indian'
  | 'andhra'
  | 'chinese'
  | 'japanese'
  | 'italian'
  | 'middle_eastern';

export type OrderMenuCategory =
  | 'Traditional Meals'
  | 'Biryani'
  | 'Starters'
  | 'Chicken Specials'
  | 'Seafood'
  | 'Vegetarian'
  | 'Desserts'
  | 'Beverages';

export type PlacementRole =
  | 'main_meals'
  | 'biryani'
  | 'starter'
  | 'side_poriyal'
  | 'appalam'
  | 'payasam'
  | 'dessert'
  | 'beverage';

export type DishSizeTier = 'lg' | 'md' | 'sm';

export interface CulturalDish {
  id: string;
  name: string;
  regionalName?: string;
  cuisine: CulturalCuisineId;
  menuCategory: OrderMenuCategory;
  description: string;
  price: number;
  currency: string;
  image: string;
  isVeg: boolean;
  spiceLevel?: 'Mild' | 'Medium' | 'Fiery';
  placementRole: PlacementRole;
  sizeTier: DishSizeTier;
  vesselLabel?: string;
}

export interface ServingPosition {
  x: number; // Percentage 0..100
  y: number; // Percentage 0..100
  widthPct: number; // Responsive width % of serving canvas
  rotation: number; // Subtle natural angle in degrees
  zIndex: number;
  zoneLabel: string;
}

export interface PlacedDishSelection {
  id: string; // Unique dish ID
  name: string;
  regionalName?: string;
  image: string;
  price: number;
  quantity: number;
  servingPosition: ServingPosition;
  cuisine: CulturalCuisineId;
  menuCategory: OrderMenuCategory;
  placementRole: PlacementRole;
  sizeTier: DishSizeTier;
  surfaceId: string;
  isVeg: boolean;
  vesselLabel?: string;
}

export interface ServingSurface {
  id: string;
  label: string;
  cuisine: CulturalCuisineId;
  items: PlacedDishSelection[];
}

export interface CulturalOrderSubmission {
  orderReference: string;
  cuisine: CulturalCuisineId;
  cuisineLabel: string;
  customerName: string;
  phone: string;
  diningMode: 'Dine-In' | 'Takeaway' | 'Delivery';
  tableOrAddress: string;
  specialNotes: string;
  items: PlacedDishSelection[];
  surfaceCount: number;
  subtotal: number;
  gst: number;
  total: number;
  createdAt: string;
}

export interface MenuItem {
  id: string;
  name: string;
  regionalName?: string;
  category: CuisineCategory;
  categoryLabel: string;
  description: string;
  ingredients: string[];
  price: number;
  currency: string;
  isVeg: boolean;
  isChefsSpecial?: boolean;
  isPopular?: boolean;
  isSignature?: boolean;
  spiceLevel?: 'Mild' | 'Medium' | 'Fiery';
  pairing?: string;
  image?: string;
}

export interface MenuCategoryTab {
  id: CuisineCategory | 'all';
  name: string;
  tagline: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'food' | 'interior' | 'kitchen' | 'experience';
  categoryLabel: string;
  imageUrl: string;
  aspectRatio: 'square' | 'portrait' | 'landscape';
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  designation: string;
  source: string;
  ratingStars: number;
}

export interface ReservationFormData {
  fullName: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  timeSlot: string;
  seatingArea: string;
  cuisinePreference: string;
  specialRequests: string;
}

export interface ConfirmedBooking extends ReservationFormData {
  bookingReference: string;
  createdAt: string;
  status: 'Confirmed' | 'Pending Staff Verification';
}
