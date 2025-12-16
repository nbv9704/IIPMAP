// ============================================
// SERVICE TYPES
// ============================================

export interface Service {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon?: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  message: string;
  service: string;
}
