export interface IndustrialAreaCardDto {
  id: string;                         // Guid
  name: string;
  slug: string;
  addressDetail: string;
  totalArea: number;
  vacantArea: number;
  landLeasePrice?: number | null;
  images: string;
  operationStartDate?: string
}

export interface IndustrialAreaPublicDetail {
  id: string;

  // Thông tin đa ngôn ngữ
  name: string;
  slug: string;

  // Địa điểm
  addressDetail: string | null;
  locationName: string | null;
  latitude: number | null;
  longitude: number | null;

  // Diện tích
  totalArea: number;
  vacantArea: number;
  occupiedArea: number;
  occupancyRate: number;

  // Hình ảnh
  images: string ;

  // Ngày tháng
  establishedDate: string | null;
  operationStartDate: string;

  // Thông tin bổ sung
  investorName: string | null;
  managementUnit: string | null;
  website: string | null;
  contactPhone: string | null;
  contactEmail: string | null;
}
