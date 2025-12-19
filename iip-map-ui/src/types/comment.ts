export interface Comment {
  id: string;
  newsId: string;
  userName: string;
  content: string;
  status: number;          // 0: pending | 1: approved | 2: rejected (tuỳ backend)
  creationTime: string;    // ISO datetime string
}
