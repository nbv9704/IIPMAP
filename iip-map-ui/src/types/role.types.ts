// Role types for authentication system

export type UserRole =
  | "customer"
  | "government"
  | "business"
  | "investor"
  | "broker"
  | "admin"
  | "staff";

export interface RoleConfig {
  id: UserRole;
  label: string;
  description: string;
  canRegister: boolean; // true = public role, false = internal role
  showInSelection: boolean; // true = show in role selection popup, false = unique login URL
  icon?: string;
}

export const ROLE_CONFIGS: Record<UserRole, RoleConfig> = {
  // PUBLIC ROLES - Show in popup, can self-register (has "Đăng ký" button)
  customer: {
    id: "customer",
    label: "Khách hàng",
    description: "Tìm hiểu thông tin KCN",
    canRegister: true,
    showInSelection: true,
  },
  investor: {
    id: "investor",
    label: "Nhà đầu tư",
    description: "Tìm kiếm cơ hội đầu tư vào KCN",
    canRegister: true,
    showInSelection: true,
  },
  broker: {
    id: "broker",
    label: "Nhà môi giới",
    description: "Kết nối và tư vấn KCN",
    canRegister: true,
    showInSelection: true,
  },

  // PROVIDED ROLES - Show in popup, but NO "Đăng ký" button (login only)
  government: {
    id: "government",
    label: "Cơ quan nhà nước",
    description: "Quản lý và giám sát KCN",
    canRegister: false, // No register button
    showInSelection: true, // Show in popup
  },
  business: {
    id: "business",
    label: "Doanh nghiệp",
    description: "Chủ sở hữu KCN, xem thống kê",
    canRegister: false, // No register button
    showInSelection: true, // Show in popup
  },

  // ADMIN ROLES - Login via unique URL only
  admin: {
    id: "admin",
    label: "Quản trị viên",
    description: "Quản lý hệ thống",
    canRegister: false,
    showInSelection: false, // Login via /login/admin
  },
  staff: {
    id: "staff",
    label: "Nhân viên IIP",
    description: "Quản lý thông tin KCN",
    canRegister: false,
    showInSelection: false, // Login via /login/staff
  },
};

// Get roles to show in selection popup (public roles only)
export const getRolesForSelection = (): RoleConfig[] => {
  return Object.values(ROLE_CONFIGS).filter((role) => role.showInSelection);
};

// Get all public roles (can register)
export const getPublicRoles = (): RoleConfig[] => {
  return Object.values(ROLE_CONFIGS).filter((role) => role.canRegister);
};

// Get all internal roles (login only)
export const getInternalRoles = (): RoleConfig[] => {
  return Object.values(ROLE_CONFIGS).filter((role) => !role.canRegister);
};

// Check if a role can register
export const canRoleRegister = (roleId: UserRole): boolean => {
  return ROLE_CONFIGS[roleId]?.canRegister ?? false;
};
