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

  const { data: menuApi, error: menuError, isLoading: menuLoading } = useGetMenusQuery({
    CategoryType: 1, // 1 = News Category
    GetChildren: false,
    LanguageCode: currentLang,
    // SortOrder: 0, // Removed - was filtering to only SortOrder=0
  });

  // Debug logging
  useEffect(() => {
    console.group("📋 Categories API Debug");
    console.log("Loading:", menuLoading);
    console.log("Data:", menuApi);
    console.log("Error:", menuError);
    
    if (menuApi) {
      console.log(`✅ Found ${menuApi.length} categories`);
      if (menuApi.length === 0) {
        console.warn("⚠️ No categories found. Check:");
        console.warn("  1. Categories exist with CategoryType = 1");
        console.warn("  2. Categories are Active");
        console.warn("  3. Backend API is responding correctly");
        console.warn("  📖 See NEWS_QUICK_FIX_GUIDE.md for help");
      }
    }
    
    if (menuError) {
      console.error("❌ Categories API Error:", menuError);
      console.error("  📖 See NEWS_DEBUG_CHECKLIST.md for help");
    }
    
    console.groupEnd();
  }, [menuApi, menuError, menuLoading]);

  // ========== State ==========
  const [menuData, setMenuData] = useState<TranslatedMenuItem[]>([]);

  // ========== Effects ==========
  // Update menuData whenever currentLang or menuApi changes
  useEffect(() => {
    const qnaSubMenus: SubMenuItem[] =
      menuApi?.map((item) => ({
        title: item.currentLanguageName,
        link: `/news/${item.code}`,
      })) || [];
    
    console.log("🔄 Building menu with", qnaSubMenus.length, "categories");
    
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
  }, [currentLang, menuApi]);

  return { menuData, currentLang };
};
