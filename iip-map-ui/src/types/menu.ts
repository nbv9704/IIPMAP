export interface MenuTranslation {
  id: string;
  languageId: string;
  translatedName: string;
  languageCode: string | null;
  languageName: string | null;
}
export interface MenuItem {
  id: string;
  code: string;
  sortOrder: number;
  categoryType: number;      // 1, 2... backend đang dùng
  isActive: boolean;

  parentId: string | null;
  parentName: string | null;

  parent: MenuItem | null;   // parent object
  children: MenuItem[] | null;

  translations: MenuTranslation[];
  currentLanguageName: string | null;

  isDeleted: boolean;
  deleterId: string | null;
  deletionTime: string | null;

  lastModificationTime: string | null;
  lastModifierId: string | null;

  creationTime: string;
  creatorId: string | null;
}
export interface MenuApiResponse {
  totalCount: number;
  items: MenuItem[];
}
