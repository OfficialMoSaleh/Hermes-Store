import React from "react";
import { useTranslation } from "../Context/LanguageContext";
import { FaGlobe } from "react-icons/fa6";

export default function LanguageToggle({ className = "" }) {
  const { language, toggleLanguage } = useTranslation();

  return (
    <button
      onClick={toggleLanguage}
      type="button"
      title={language === "ar" ? "Switch to English" : "التبديل إلى العربية"}
      className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl border border-gray-200/90 bg-gray-50/90 hover:bg-green-50 hover:border-green-300 text-gray-700 hover:text-green-700 text-xs sm:text-sm font-bold transition-all duration-200 shadow-2xs active:scale-95 shrink-0 ${className}`}
    >
      <FaGlobe className="text-green-600 text-xs sm:text-sm shrink-0" />
      <span className="sm:hidden font-extrabold">{language === "ar" ? "EN" : "عربي"}</span>
      <span className="hidden sm:inline">{language === "ar" ? "English" : "العربية"}</span>
    </button>
  );
}
