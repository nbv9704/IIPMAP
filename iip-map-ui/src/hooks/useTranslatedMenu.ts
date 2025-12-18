// ============================================
// IMPORTS
// ============================================
import { useEffect, useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { getTranslation } from "@/utils/translations";
import { useGetMenusQuery } from "@/redux/slice/menuApiSlice";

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


export const useTranslatedMenu = () => {
  const { currentLang } = useLanguage();

  const { data: menuNew } = useGetMenusQuery({
    CategoryType: 1,
    // GetChildren: true,
    LanguageCode: currentLang,
    // SortOrder: 0,
  });
  const { data: menuListing } = useGetMenusQuery({
    CategoryType: 3,
    LanguageCode: currentLang,
  });

  // ========== State ==========
  const [menuData, setMenuData] = useState<TranslatedMenuItem[]>([]);

  useEffect(() => {
    const newSubMenus: SubMenuItem[] =
      menuNew?.map((item) => ({
        title: item.currentLanguageName,
        link: `/news/${item.code}`,
      })) || [];

    const listingSubMenus: SubMenuItem[] =
      menuListing?.map((item) => ({
        title: item.currentLanguageName,
        link: `/listings/${item.code}`,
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
        has_dropdown: true,
        title: getTranslation(currentLang, "menu.listings"),
        link: "/listings",
        sub_menus: listingSubMenus,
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
        sub_menus: newSubMenus,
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
  }, [currentLang, menuNew, menuListing]);

  return { menuData, currentLang };
};
