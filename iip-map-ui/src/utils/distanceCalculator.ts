// ============================================
// DISTANCE CALCULATOR
// ============================================
// Tính khoảng cách giữa 2 điểm GPS bằng công thức Haversine

/**
 * Tính khoảng cách giữa 2 tọa độ GPS (km)
 * @param lat1 Latitude điểm 1
 * @param lon1 Longitude điểm 1
 * @param lat2 Latitude điểm 2
 * @param lon2 Longitude điểm 2
 * @returns Khoảng cách (km)
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371 // Bán kính Trái Đất (km)
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const straightDistance = R * c
  
  // Điều chỉnh để gần với khoảng cách đường đi thực tế hơn
  // Hệ số 1.3-1.4 là trung bình cho đường bộ (tùy địa hình)
  const roadFactor = 1.35
  const adjustedDistance = straightDistance * roadFactor
  
  return Math.round(adjustedDistance * 10) / 10 // Làm tròn 1 chữ số thập phân
}

/**
 * Chuyển độ sang radian
 */
function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180
}

/**
 * Format khoảng cách hiển thị
 */
export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)}m`
  }
  return `${km}km`
}
