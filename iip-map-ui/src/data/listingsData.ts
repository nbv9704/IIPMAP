// ============================================
// MOCK LISTINGS DATA
// ============================================
import { Listing } from "@/types/listing.types";

export const mockListings: Listing[] = Array.from({ length: 16 }, (_, i) => ({
  id: `listing-${i + 1}`,
  title: "KHU CÔNG NGHIỆP TIÊN SƠN - BẮC NINH",
  address: "Phường Đồng Nguyên, xã Đại Đồng, phường Tam Sơn, tỉnh Bắc Ninh",
  area: "402.82 ha",
  vacantLand: "Còn",
  duration: "2019 - 2030",
  price: "115 USD/m2",
  image: "/assets/images/zones/zone-placeholder.jpg",
  isBookmarked: false,
}));
