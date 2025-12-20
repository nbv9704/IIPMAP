// ============================================
// LISTING TYPES
// ============================================

export interface Listing {
  id: string;
  title: string;
  address: string;
  area: string; // e.g., "402.82 ha"
  vacantLand: string; // e.g., "Còn" (Available)
  duration: string; // e.g., "2019 - 2030"
  price: string; // e.g., "115 USD/m2"
  image: string;
  type: "rent" | "transfer"; // Type of listing: rent or transfer
  verified: boolean; // Verification status
  isBookmarked?: boolean;
}

export interface ListingFilters {
  location: string;
  category: string;
  priceRange: string;
  searchQuery: string;
}
