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
