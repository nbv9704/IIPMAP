// ============================================
// MOCK LISTINGS DATA
// ============================================
import { Listing } from "@/types/listing.types";

export const mockListings: Listing[] = Array.from({ length: 16 }, (_, i) => ({
  id: `listing-${i + 1}`,
  title: `KHU CÔNG NGHIỆP TIÊN SƠN - BẮC NINH ${i + 1}`,
  address: "Phường Đồng Nguyên, xã Đại Đồng, phường Tam Sơn, tỉnh Bắc Ninh",
  area: "402.82 ha",
  vacantLand: "Còn",
  duration: "2019 - 2030",
  price: "115 USD/m2",
  image: "/assets/images/zones/zone-placeholder.jpg",
  type: i % 3 === 0 ? "transfer" : "rent", // Mix of rent and transfer listings
  verified: i % 2 === 0, // Mix of verified and unverified listings
  isBookmarked: false,
}));
