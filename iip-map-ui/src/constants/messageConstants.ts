// ============================================
// MESSAGE CONSTANTS
// ============================================

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
  ZONE_NOT_FOUND: 'Không tìm thấy khu công nghiệp',
  NEWS_NOT_FOUND: 'Không tìm thấy tin tức',
  VIDEO_NOT_FOUND: 'Không tìm thấy video',
  USER_NOT_FOUND: 'Không tìm thấy người dùng',
  NETWORK_ERROR: 'Lỗi kết nối mạng',
  GENERIC_ERROR: 'Đã có lỗi xảy ra',
  UNAUTHORIZED: 'Bạn cần đăng nhập để thực hiện thao tác này',
  FORBIDDEN: 'Bạn không có quyền truy cập',
} as const

/**
 * Success messages
 */
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Đăng nhập thành công',
  REGISTER_SUCCESS: 'Đăng ký thành công',
  UPDATE_SUCCESS: 'Cập nhật thành công',
  DELETE_SUCCESS: 'Xóa thành công',
  UPLOAD_SUCCESS: 'Tải lên thành công',
  COPY_SUCCESS: 'Đã sao chép',
  SHARE_SUCCESS: 'Đã chia sẻ',
} as const

/**
 * Loading messages
 */
export const LOADING_MESSAGES = {
  LOADING: 'Đang tải...',
  CHECKING_AUTH: 'Đang kiểm tra xác thực...',
  UPLOADING: 'Đang tải lên...',
  PROCESSING: 'Đang xử lý...',
  REDIRECTING: 'Đang chuyển hướng...',
} as const

/**
 * Empty state messages
 */
export const EMPTY_STATE_MESSAGES = {
  NO_DATA: 'Không có dữ liệu',
  NO_RESULTS: 'Không tìm thấy kết quả',
  NO_NEWS: 'Chưa có tin tức nào',
  NO_VIDEOS: 'Chưa có video nào',
  NO_COMMENTS: 'Chưa có bình luận nào',
  NO_NOTIFICATIONS: 'Chưa có thông báo nào',
  NO_MESSAGES: 'Chưa có tin nhắn nào',
  NO_FILES: 'Chưa có file nào',
  NO_MEDIA: 'Chưa có media nào',
  NO_PINNED: 'Chưa có tin nhắn được ghim',
} as const

/**
 * Placeholder texts
 */
export const PLACEHOLDERS = {
  SEARCH: 'Tìm kiếm...',
  SEARCH_NEWS: 'Tìm kiếm tin tức...',
  SEARCH_VIDEOS: 'Tìm kiếm video...',
  SEARCH_ZONES: 'Tìm kiếm khu công nghiệp...',
  EMAIL: 'Email của bạn',
  PASSWORD: 'Mật khẩu',
  COMMENT: 'Viết bình luận...',
  MESSAGE: 'Nhập tin nhắn...',
  NAME: 'Họ và tên',
  PHONE: 'Số điện thoại',
} as const

/**
 * Button labels
 */
export const BUTTON_LABELS = {
  LOGIN: 'Đăng nhập',
  REGISTER: 'Đăng ký',
  LOGOUT: 'Đăng xuất',
  SUBMIT: 'Gửi',
  CANCEL: 'Hủy',
  SAVE: 'Lưu',
  DELETE: 'Xóa',
  EDIT: 'Sửa',
  UPLOAD: 'Tải lên',
  DOWNLOAD: 'Tải xuống',
  SHARE: 'Chia sẻ',
  COPY: 'Sao chép',
  LIKE: 'Thích',
  UNLIKE: 'Bỏ thích',
  FOLLOW: 'Theo dõi',
  UNFOLLOW: 'Bỏ theo dõi',
  LOAD_MORE: 'Xem thêm',
  VIEW_ALL: 'Xem tất cả',
  BACK: 'Quay lại',
  NEXT: 'Tiếp theo',
  CLOSE: 'Đóng',
} as const

/**
 * Feature status messages
 */
export const FEATURE_STATUS = {
  COMING_SOON: 'Tính năng đang được phát triển',
  UNDER_CONSTRUCTION: 'Đang trong quá trình xây dựng',
  MAINTENANCE: 'Đang bảo trì',
  BETA: 'Phiên bản Beta',
} as const

/**
 * Validation messages
 */
export const VALIDATION_MESSAGES = {
  REQUIRED: 'Trường này là bắt buộc',
  INVALID_EMAIL: 'Email không hợp lệ',
  INVALID_PHONE: 'Số điện thoại không hợp lệ',
  PASSWORD_TOO_SHORT: 'Mật khẩu phải có ít nhất 6 ký tự',
  PASSWORD_MISMATCH: 'Mật khẩu không khớp',
  INVALID_FORMAT: 'Định dạng không hợp lệ',
} as const
