import React, { createContext, useContext, useEffect, useState } from "react";
import { translations } from "../../locales/translations";

export const LanguageContext = createContext();

export default function LanguageContextProvider({ children }) {
  // Initialize language from localStorage or default to 'ar' (since user explicitly requested full Arabic support)
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem("hermes_lang") || "ar";
  });

  const isRtl = language === "ar";

  const setLanguage = (newLang) => {
    if (newLang === "ar" || newLang === "en") {
      setLanguageState(newLang);
      localStorage.setItem("hermes_lang", newLang);
    }
  };

  const toggleLanguage = () => {
    const nextLang = language === "ar" ? "en" : "ar";
    setLanguage(nextLang);
  };

  useEffect(() => {
    // Apply document attributes for RTL / LTR
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";

    if (isRtl) {
      document.body.classList.add("rtl");
      document.body.classList.remove("ltr");
    } else {
      document.body.classList.add("ltr");
      document.body.classList.remove("rtl");
    }
  }, [language, isRtl]);

  // Translation helper function with parameter interpolation
  const t = (key, params = {}) => {
    let text = translations[language]?.[key] ?? translations["ar"]?.[key] ?? key;
    if (typeof text === "string" && params && typeof params === "object") {
      Object.keys(params).forEach((paramKey) => {
        text = text.replace(new RegExp(`\\{${paramKey}\\}`, "g"), params[paramKey]);
      });
    }
    return text;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        isRtl,
        setLanguage,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useTranslation must be used within a LanguageContextProvider");
  }
  return context;
};
