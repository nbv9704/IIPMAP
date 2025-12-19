export enum BookingContact {
  News = 1,
  Video = 2,
}

export enum BookingPurpose {
  LandRental = 1,
  FactoryRental = 2,
}

export enum BookingStatus {
  Pending = 0,
  Approved = 1,
  Progress = 2,
  Completed = 3,
  Canceled = 4,
  Rejected = 5,
}

export interface IndustrialTranslation {
  id: string;
  languageId: string;
  languageCode: string;
  languageName: string;

  name: string;
  shortDescription: string | null;
  fullDescription: string;
  addressDetail: string | null;

  slug: string;
  metaTitle: string | null;
  metaDescription: string | null;
  metaKeywords: string | null;

  investorInfo: string | null;
  infrastructureDetails: string | null;
  developmentPlan: string | null;
  contactInfo: string | null;
  advantages: string | null;
  investmentPolicy: string | null;
}
export interface Industrial {
  id: string;
  code: string;
  isActive: boolean;

  locationId: string;
  locationName: string | null;
  addressDetail: string;

  latitude: number;
  longitude: number;

  totalArea: number;
  occupiedArea: number;
  vacantArea: number;
  occupancyRate: number;

  categoryId: string;
  categoryName: string | null;
  industryCode: string;

  status: number;
  approvalStatus: number;

  images: string;
  establishedDate: string;
  operationStartDate: string;

  investorName: string;
  managementUnit: string;
  contactPhone: string;
  contactEmail: string;
  website: string;

  translations: IndustrialTranslation[];
  currentLanguageName: string | null;

  isDeleted: boolean;
  creationTime: string;
  lastModificationTime: string | null;
}
export interface BookingItem {
  id: string;

  title: string;
  contactType: BookingContact;
  purposed: BookingPurpose;
  status: BookingStatus;

  email: string;
  phone: string;

  companyName: string;
  customerName: string;

  startedAt: string;
  endedAt: string;

  numberOfGuest: number;

  industrial: Industrial;
  industrialName: string;

  isDeleted: boolean;
  creationTime: string;
  lastModificationTime: string | null;
}
export interface GuestPayload {
  guestName: string;
  guestType: number;
}

export interface CreateBookingPayload {
  UserId: string;
  title: string;
  content: string;
  industrialId: string;
  contactType: number;
  url: string;
  email: string;
  phone: string;
  companyName: string;
  customerName: string;
  purposed: number;
  startedAt: string;
  endedAt: string;
  note?: string;
  guests: GuestPayload[];
}
export enum BookingGuestType {
  CEO = 1,
  COO = 2,
  CFO = 3,
  Director = 4,
  Manager = 5,
  Supervisor = 6,
  TeamLeader = 7,
  Staff = 8,
  Intern = 9,
}

export const BOOKING_GUEST_OPTIONS = [
  { key: "ceo", value: BookingGuestType.CEO },
  { key: "coo", value: BookingGuestType.COO },
  { key: "cfo", value: BookingGuestType.CFO },
  { key: "director", value: BookingGuestType.Director },
  { key: "manager", value: BookingGuestType.Manager },
  { key: "supervisor", value: BookingGuestType.Supervisor },
  { key: "teamLeader", value: BookingGuestType.TeamLeader },
  { key: "staff", value: BookingGuestType.Staff },
  { key: "intern", value: BookingGuestType.Intern },
];

