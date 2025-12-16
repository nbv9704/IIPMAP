// ============================================
// NAVIGATION CONSTANTS
// ============================================
// Constants liên quan đến navigation và routing

/**
 * Timeout cho navigation loading (milliseconds)
 * Sau thời gian này, loading spinner sẽ tự động ẩn để tránh stuck
 */
export const NAVIGATION_TIMEOUT_MS = 5000;

/**
 * Delay trước khi hiển thị loading spinner (milliseconds)
 * Tránh flash loading cho navigation nhanh
 */
export const NAVIGATION_LOADING_DELAY_MS = 200;
