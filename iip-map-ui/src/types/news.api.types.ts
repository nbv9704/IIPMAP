// ============================================
// NEWS API TYPES
// ============================================

export interface NewsDto {
  id: string;
  image: string;
  title: string;
  subContent: string | null;
  approvedTime: string;
  code: string;
  viewCount: number;
  categoryCode: string;
  categoryName: string;
  content?: string;
  description?: string;
  keywords?: string;
  pageTitle?: string;
  likes?: number;
  comments?: number;
}

export interface NewsCategoryDto {
  id: string;
  name: string;
  code: string;
  description?: string;
}

export interface NewsQueryParams {
  page?: number;
  pageSize?: number;
  languageCode?: string;
  categoryCode?: string;
  keyword?: string;
  sortBy?: "MostViewed" | "Newest";
}

export interface PaginatedNewsResponse {
  totalCount: number;
  items: NewsDto[];
  pageNumber?: number;
  pageSize?: number;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
}
