// ============================================
// MAP CONSTANTS
// ============================================
// Constants cho Mapbox và các tính toán bản đồ

/**
 * Bán kính Trái Đất tính bằng km (sử dụng cho Haversine formula)
 */
export const EARTH_RADIUS_KM = 6371;

/**
 * Số điểm để vẽ hình tròn trên bản đồ
 * Càng nhiều điểm thì hình tròn càng mượt
 */
export const CIRCLE_POINTS = 64;

/**
 * Tỷ giá VND sang USD (ước tính)
 * Sử dụng để convert giá thuê từ VND sang USD
 */
export const VND_TO_USD_RATE = 26.36;

/**
 * Tọa độ trung tâm mặc định của bản đồ (Hà Nội)
 * [longitude, latitude]
 */
export const DEFAULT_MAP_CENTER: [number, number] = [105.8342, 21.0278];

/**
 * Zoom level mặc định của bản đồ
 */
export const DEFAULT_MAP_ZOOM = 5.3;

/**
 * Màu sắc cho các tỉnh/vùng trên bản đồ
 * 34 màu khác nhau để phân biệt các tỉnh
 */
export const REGION_COLORS = [
  '#e74c3c', '#9b59b6', '#3498db', '#16a085', '#f39c12', '#d35400', '#1abc9c', '#2ecc71',
  '#e67e22', '#f1c40f', '#8e44ad', '#2980b9', '#c0392b', '#27ae60', '#d68910', '#8e6ca7',
  '#58bfc0', '#e17055', '#6c5ce7', '#fd79a8', '#00b894', '#fdcb6e', '#6c757d', '#0984e3',
  '#b2bec3', '#fab1a0', '#e17055', '#74b9ff', '#ffeaa7', '#a29bfe', '#55efc4', '#e84393',
  '#00cec9', '#ff7675',
];

/**
 * Màu cho industrial zones
 */
export const ZONE_COLOR_NORMAL = '#ff9f1c'; // Orange
export const ZONE_COLOR_HIGHLIGHTED = '#00e5ff'; // Cyan
