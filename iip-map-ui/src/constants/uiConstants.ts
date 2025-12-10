// ============================================
// UI CONSTANTS
// ============================================

/**
 * Loading and skeleton loader dimensions
 */
export const SKELETON_LOADER = {
  MENU_WIDTH: '400px',
  MENU_HEIGHT: '40px',
  LANGUAGE_WIDTH: '200px',
  LANGUAGE_HEIGHT: '40px',
  BACKGROUND: '#f0f0f0',
  BORDER_RADIUS: '4px',
} as const

/**
 * Empty state styling
 */
export const EMPTY_STATE = {
  PADDING: '60px 20px',
  TEXT_ALIGN: 'center' as const,
  COLOR: '#999',
  FONT_SIZE: '16px',
} as const

/**
 * Loading state styling
 */
export const LOADING_STATE = {
  MIN_HEIGHT: '60vh',
  DISPLAY: 'flex',
  ALIGN_ITEMS: 'center' as const,
  JUSTIFY_CONTENT: 'center' as const,
  BACKGROUND: '#f5f8ff',
  PADDING: '40px',
} as const

/**
 * Image dimensions for news
 */
export const NEWS_IMAGE = {
  HERO_WIDTH: 1088,
  HERO_HEIGHT: 481,
  THUMBNAIL_WIDTH: 318,
  THUMBNAIL_HEIGHT: 179,
  OBJECT_FIT: 'cover' as const,
} as const

/**
 * Video player dimensions
 */
export const VIDEO_PLAYER = {
  AVATAR_SIZE: 120,
  THUMBNAIL_WIDTH: 400,
  THUMBNAIL_HEIGHT: 600,
  OBJECT_FIT: 'cover' as const,
} as const

/**
 * Z-index layers
 */
export const Z_INDEX = {
  DROPDOWN: 1000,
  STICKY_HEADER: 1010,
  MODAL_BACKDROP: 1020,
  MODAL: 1030,
  TOOLTIP: 1040,
  NOTIFICATION: 1050,
  LOADING_OVERLAY: 9999,
} as const

/**
 * Animation durations (in milliseconds)
 */
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  VERY_SLOW: 1000,
} as const

/**
 * Breakpoints for responsive design
 */
export const BREAKPOINTS = {
  MOBILE: 576,
  TABLET: 768,
  DESKTOP: 992,
  LARGE_DESKTOP: 1200,
  EXTRA_LARGE: 1400,
} as const

/**
 * Common spacing values
 */
export const SPACING = {
  XS: '4px',
  SM: '8px',
  MD: '16px',
  LG: '24px',
  XL: '32px',
  XXL: '48px',
} as const

/**
 * Common border radius values
 */
export const BORDER_RADIUS = {
  SM: '4px',
  MD: '8px',
  LG: '12px',
  XL: '16px',
  CIRCLE: '50%',
} as const

/**
 * Share button colors
 */
export const SHARE_COLORS = {
  COPY_LINK: '#3B82F6',
  WHATSAPP: '#14B8A6',
  FACEBOOK: '#1877F2',
  EMAIL: '#EA4335',
} as const

/**
 * Flag icon styling
 */
export const FLAG_ICON = {
  WIDTH: '24px',
  HEIGHT: '16px',
  BORDER_RADIUS: '2px',
  MARGIN_RIGHT: '8px',
} as const

/**
 * Chat and message styling
 */
export const CHAT = {
  EMPTY_PADDING: '20px',
  EMPTY_COLOR: '#999',
  POPUP_PADDING: '40px',
} as const
