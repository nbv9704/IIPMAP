export interface BannerDynamic {
  id: string;
  languageId: string;
  languageName: string;
  name: string;
  img?: string;       
  url: string;
  images?: string;     
  languageCode: string; 
}

export interface Banner {
  id: string;
  index: number;
  type: number;
  accepted: boolean;
  dynamics: BannerDynamic[];

  currentLanguageName: string;
  currentLanguageImg: string;
}
