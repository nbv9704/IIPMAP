export interface News {
  id: string;               
  image: string ;
  title: string;
  subContent: string | null;
  approvedTime: string;      
  code: string;
  viewCount: number;
  categoryCode: string | null;
  categoryName: string | null;
}
export interface GetNewsInput {
  page?: number;
  pageSize?: number;
  languageCode?: string;
  categoryCode?: string;
  keyword?: string;
  
  sortBy?: "MostViewed" | "Newest";
}

export interface PagedResult<T> {
  totalCount: number;
  items: T[];
}

export interface NewsDetail {
  id: string;
  image: string | null;
  title: string;
  content: string;
  description: string | null;
  keywords: string | null;
  pageTitle: string | null;
  approvedTime: string;
  viewCount: number;
  categoryCode: string | null;
  categoryName: string | null;
  likes?: number;
  comments?: number;
}
