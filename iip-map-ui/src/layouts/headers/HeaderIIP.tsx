// ============================================
// IMPORTS
// ============================================
"use client"
import NavMenuIIP from "./NavMenuIIP"
import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import UseSticky from "@/hooks/UseSticky"
import { useLanguage, type LanguageCode } from "@/hooks/useLanguage"
import { getTranslation } from "@/utils/translations"
import { useAuthModal } from "@/contexts/AuthModalContext"

// ============================================
// LOGO CONFIGURATION
// ============================================
// HƯỚNG DẪN THAY LOGO:
// 1. Đặt file logo của bạn vào thư mục: public/assets/images/logo/
//    Ví dụ: public/assets/images/logo/iip-logo.png hoặc iip-logo.svg
// 2. Sửa dòng import bên dưới, thay "logo_01.svg" bằng tên file logo của bạn:
import logo from "@/assets/images/fav-icon/icon.png";
// Ví dụ: import logo from "@/assets/images/logo/iip-logo.svg";

// ============================================
// COMPONENT: HeaderIIP
// ============================================
const HeaderIIP = () => {
   // ========== Hooks ==========
   const { sticky } = UseSticky();
   const { currentLang, setCurrentLang, isLoading } = useLanguage();
   const { openRoleSelection } = useAuthModal();
   const [isClient, setIsClient] = useState(false);

   // ========== Effects ==========
   useEffect(() => {
      setIsClient(true);
   }, []);

   // ========== Loading State ==========
   if (isLoading || !isClient) {
      return (
         <header className={`header-iip ${sticky ? "sticky" : ""}`}>
            <div className="header-iip-container">
               <div className="logo-iip">
                  <Link href="/">
                     <Image src={logo} alt="IIPMap.AI" width={30} height={29} />
                  </Link>
               </div>
               <nav className="nav-iip">
                  {/* Skeleton loader for menu */}
                  <div className="skeleton-loader menu" />
               </nav>
               <div className="header-iip-right">
                  <div className="skeleton-loader language" />
               </div>
            </div>
         </header>
      );
   }

   // ========== Language Options ==========
   const languages = [
      { code: "vi" as LanguageCode, name: "Tiếng Việt", flagCode: "vn" },
      { code: "en" as LanguageCode, name: "English", flagCode: "us" },
      { code: "ja" as LanguageCode, name: "日本語", flagCode: "jp" },
      { code: "ko" as LanguageCode, name: "한국어", flagCode: "kr" },
      { code: "zh" as LanguageCode, name: "中文", flagCode: "cn" },
   ];

   // ========== Render ==========
   return (
      <header className={`header-iip ${sticky ? "sticky" : ""}`}>
         <div className="header-iip-container">
            {/* Logo */}
            <div className="logo-iip">
               <Link href="/">
                  <Image src={logo} alt="IIPMap.AI" width={30} height={29} />
               </Link>
            </div>

            {/* Navigation Menu */}
            <nav className="nav-iip">
               <NavMenuIIP />
            </nav>

            {/* Right Side: Language Switcher + Login Button */}
            <div className="header-iip-right">
               {/* Language Switcher */}
            <div className="language-switcher">
                  {isClient && languages.map((lang) => (
                     <button
                        key={lang.code}
                        className={`lang-btn ${currentLang === lang.code ? 'active' : ''}`}
                        onClick={() => setCurrentLang(lang.code)}
                        title={lang.name}
                        type="button"
                     >
                        <span 
                           className="flag-icon"
                           style={{ backgroundImage: `url(https://flagcdn.com/w40/${lang.flagCode}.png)` }}
                        />
                     </button>
                  ))}
               </div>

               {/* Login Button */}
               <button onClick={openRoleSelection} className="btn-login-iip">
                  {isClient ? getTranslation(currentLang, 'header.login') : 'Đăng nhập'}
               </button>
            </div>
         </div>
      </header>
   )
}

export default HeaderIIP
