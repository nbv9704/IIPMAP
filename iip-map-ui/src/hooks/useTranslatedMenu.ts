// ============================================
// IMPORTS
// ============================================
import { useEffect, useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";
import { useGetMenusQuery } from "@/redux/slice/menuApiSlice";

// ============================================
// TYPES
// ============================================
interface SubMenuItem {
  title: string;
  link: string;
}

interface TranslatedMenuItem {
  id: number;
  title: string;
  link: string;
  has_dropdown: boolean;
  sub_menus?: SubMenuItem[];
}

// ============================================
// HOOK: useTranslatedMenu
// ============================================
/**
 * Custom hook for managing translated menu items
 * Automatically updates menu translations when language changes
 * 
 * @returns Object containing translated menu data
 */
export const useTranslatedMenu = () => {
  // ========== Hooks ==========
  const { currentLang } = useLanguage();

  const { data: menuApi } = useGetMenusQuery({
    // CategoryType: 1,
    // GetChildren: true,
    // LanguageCode: currentLang,
    // SortOrder: 0,
  });

  // ========== State ==========
  const [menuData, setMenuData] = useState<TranslatedMenuItem[]>([]);

  // ========== Effects ==========
  // Update menuData whenever currentLang changes
  useEffect(() => {
    const qnaSubMenus: SubMenuItem[] =
      menuApi?.map((item) => ({
        title: item.currentLanguageName,
        link: `/news/${item.code}`,
      })) || [];
    const newMenuData: TranslatedMenuItem[] = [
      {
        id: 2,
        has_dropdown: false,
        title: getTranslation(currentLang, "menu.aboutUs"),
        link: "/about-us",
      },
      {
        id: 3,
        has_dropdown: false,
        title: getTranslation(currentLang, "menu.listings"),
        link: "/listings",
      },
      {
        id: 4,
        has_dropdown: false,
        title: getTranslation(currentLang, "menu.video"),
        link: "/video",
      },
      {
        id: 5,
        has_dropdown: true,
        title: getTranslation(currentLang, "menu.qna"),
        link: "/news",
        sub_menus: qnaSubMenus,
      },
      {
        id: 6,
        has_dropdown: false,
        title: getTranslation(currentLang, "menu.booking"),
        link: "/booking",
      },
      {
        id: 7,
        has_dropdown: false,
        title: getTranslation(currentLang, "menu.servicesContact"),
        link: "/services",
      },
    ];
    setMenuData(newMenuData);
  }, [currentLang]);

  return { menuData, currentLang };
};
