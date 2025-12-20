// Danh sách đầy đủ 63 tỉnh/thành phố Việt Nam
const ALL_PROVINCES = [
  "An Giang",
  "Bà Rịa - Vũng Tàu",
  "Bạc Liêu",
  "Bắc Giang",
  "Bắc Kạn",
  "Bắc Ninh",
  "Bến Tre",
  "Bình Dương",
  "Bình Định",
  "Bình Phước",
  "Bình Thuận",
  "Cà Mau",
  "Cao Bằng",
  "Cần Thơ",
  "Đà Nẵng",
  "Đắk Lắk",
  "Đắk Nông",
  "Điện Biên",
  "Đồng Nai",
  "Đồng Tháp",
  "Gia Lai",
  "Hà Giang",
  "Hà Nam",
  "Hà Nội",
  "Hà Tĩnh",
  "Hải Dương",
  "Hải Phòng",
  "Hậu Giang",
  "Hòa Bình",
  "Hưng Yên",
  "Khánh Hòa",
  "Kiên Giang",
  "Kon Tum",
  "Lai Châu",
  "Lâm Đồng",
  "Lạng Sơn",
  "Lào Cai",
  "Long An",
  "Nam Định",
  "Nghệ An",
  "Ninh Bình",
  "Ninh Thuận",
  "Phú Thọ",
  "Phú Yên",
  "Quảng Bình",
  "Quảng Nam",
  "Quảng Ngãi",
  "Quảng Ninh",
  "Quảng Trị",
  "Sóc Trăng",
  "Sơn La",
  "Tây Ninh",
  "Thái Bình",
  "Thái Nguyên",
  "Thanh Hóa",
  "Thừa Thiên Huế",
  "Tiền Giang",
  "TP Hồ Chí Minh",
  "Trà Vinh",
  "Tuyên Quang",
  "Vĩnh Long",
  "Vĩnh Phúc",
  "Yên Bái",
]

/**
 * Danh sách tỉnh đã sát nhập hành chính (29 tỉnh)
 * Các tỉnh này sẽ KHÔNG hiển thị trong dropdown filter
 * Vì chúng đã được gộp vào tỉnh cha
 */
const MERGED_PROVINCES = [
  "Bà Rịa - Vũng Tàu",  // → TP Hồ Chí Minh
  "Bạc Liêu",           // → Cà Mau
  "Bắc Giang",          // → Bắc Ninh
  "Bắc Kạn",            // → Thái Nguyên
  "Bến Tre",            // → Vĩnh Long
  "Bình Dương",         // → TP Hồ Chí Minh
  "Bình Định",          // → Gia Lai
  "Bình Phước",         // → Đồng Nai
  "Bình Thuận",         // → Lâm Đồng
  "Đắk Nông",           // → Lâm Đồng
  "Hà Giang",           // → Tuyên Quang
  "Hà Nam",             // → Ninh Bình
  "Hải Dương",          // → Hải Phòng
  "Hậu Giang",          // → Cần Thơ
  "Hòa Bình",           // → Phú Thọ
  "Kiên Giang",         // → An Giang
  "Kon Tum",            // → Quảng Ngãi
  "Long An",            // → Tây Ninh
  "Nam Định",           // → Ninh Bình
  "Ninh Thuận",         // → Khánh Hòa
  "Phú Yên",            // → Đắk Lắk
  "Quảng Bình",         // → Quảng Trị
  "Quảng Nam",          // → Đà Nẵng
  "Sóc Trăng",          // → Cần Thơ
  "Thái Bình",          // → Hưng Yên
  "Tiền Giang",         // → Đồng Tháp
  "Trà Vinh",           // → Vĩnh Long
  "Vĩnh Phúc",          // → Phú Thọ
  "Yên Bái",            // → Lào Cai
]

/**
 * Danh sách tỉnh hiển thị trong filter (34 tỉnh cha)
 * Loại bỏ 29 tỉnh đã sát nhập để tránh nhầm lẫn
 * 
 * Lý do: Các tỉnh đã sát nhập dùng chung LocationId với tỉnh cha,
 * nên chỉ cần hiển thị tỉnh cha trong dropdown là đủ
 */
export const PROVINCES = ALL_PROVINCES.filter(
  province => !MERGED_PROVINCES.includes(province)
)

/**
 * Kiểm tra xem tỉnh có trong danh sách đã sát nhập không
 */
export function isMergedProvince(provinceName: string): boolean {
  return MERGED_PROVINCES.includes(provinceName)
}

/**
 * Map tỉnh con → tỉnh cha (29 tỉnh đã sát nhập)
 */
const PROVINCE_PARENT_MAP: Record<string, string> = {
  "Bà Rịa - Vũng Tàu": "TP Hồ Chí Minh",
  "Bạc Liêu": "Cà Mau",
  "Bắc Giang": "Bắc Ninh",
  "Bắc Kạn": "Thái Nguyên",
  "Bến Tre": "Vĩnh Long",
  "Bình Dương": "TP Hồ Chí Minh",
  "Bình Định": "Gia Lai",
  "Bình Phước": "Đồng Nai",
  "Bình Thuận": "Lâm Đồng",
  "Đắk Nông": "Lâm Đồng",
  "Hà Giang": "Tuyên Quang",
  "Hà Nam": "Ninh Bình",
  "Hải Dương": "Hải Phòng",
  "Hậu Giang": "Cần Thơ",
  "Hòa Bình": "Phú Thọ",
  "Kiên Giang": "An Giang",
  "Kon Tum": "Quảng Ngãi",
  "Long An": "Tây Ninh",
  "Nam Định": "Ninh Bình",
  "Ninh Thuận": "Khánh Hòa",
  "Phú Yên": "Đắk Lắk",
  "Quảng Bình": "Quảng Trị",
  "Quảng Nam": "Đà Nẵng",
  "Sóc Trăng": "Cần Thơ",
  "Thái Bình": "Hưng Yên",
  "Tiền Giang": "Đồng Tháp",
  "Trà Vinh": "Vĩnh Long",
  "Vĩnh Phúc": "Phú Thọ",
  "Yên Bái": "Lào Cai",
}

/**
 * Lấy tỉnh cha của tỉnh đã sát nhập
 * Ví dụ: "Kiên Giang" → "An Giang"
 */
export function getParentProvince(provinceName: string): string | null {
  return PROVINCE_PARENT_MAP[provinceName] || null
}

/**
 * Lấy danh sách tỉnh con đã sát nhập vào tỉnh cha
 * Ví dụ: "An Giang" → ["Kiên Giang"]
 */
export function getMergedProvinces(parentProvinceName: string): string[] {
  return Object.entries(PROVINCE_PARENT_MAP)
    .filter(([_, parent]) => parent === parentProvinceName)
    .map(([child, _]) => child)
}
