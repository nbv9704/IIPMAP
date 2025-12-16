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
  categoryType: number;
  isActive: boolean;

  parentId: string | null;
  parentName: string | null;
  parent: MenuItem | null;

  children: MenuItem[];

  translations: MenuTranslation[];

  currentLanguageName: string;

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
