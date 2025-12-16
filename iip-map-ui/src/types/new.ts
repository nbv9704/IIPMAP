export interface News {
  id: string;               
  image: string ;
  title: string;
  subContent: string | null;
  approvedTime: string;      
  code: string;
  viewCount: number;
  categoryCode: string ;
  categoryName: string ;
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
  image: string ;
  title: string;
  content: string;
  description: string ;
  keywords: string ;
  pageTitle: string ;
  approvedTime: string;
  viewCount: number;
  categoryCode: string ;
  categoryName: string ;
  likes?: number;
  comments?: number;
  code: string;
}
