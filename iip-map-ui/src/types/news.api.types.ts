// ============================================
// NEWS API TYPES
// ============================================
// Matching backend DTOs from admin.iipmap.Application.Contracts/News/Public

export interface NewsDto {
  id: string;
  image?: string;
  title: string;
  subContent?: string;
  content?: string;
  description?: string;
  keywords?: string;
  pageTitle?: string;
  approvedTime?: string;
  code: string;
  viewCount: number;
  categoryCode?: string;
  categoryName?: string;
}

export interface NewsCategoryDto {
  id: string;
  code: string;
  name?: string;
}

export interface NewsCommentDto {
  id: string;
  newsId: string;
  userName: string;
  content: string;
  status: number;
  creationTime: string;
}

// Query params matching backend PublicNewsListInput
export interface NewsQueryParams {
  languageCode?: string;
  categoryCode?: string;
  sortBy?: string;
  keyword?: string;
  page?: number;
  pageSize?: number;
  // Legacy support
  search?: string;
  category?: string;
}

// Backend returns PagedResultDto<T>
export interface PaginatedNewsResponse {
  items: NewsDto[];
  totalCount: number;
}
