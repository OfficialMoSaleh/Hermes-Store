import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "../Context/LanguageContext";
import { FaHome, FaCompass } from "react-icons/fa";

export default function Notfound() {
  const { t, isRtl } = useTranslation();

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-gradient-to-b from-gray-50/50 to-white">
      <div className="max-w-md w-full text-center">
        {/* Visual Badge */}
        <div className="relative inline-block mb-6">
          <span className="text-8xl sm:text-9xl font-black text-gray-100 tracking-tighter select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-green-600/10 text-green-600 flex items-center justify-center text-3xl shadow-inner border border-green-200/50 animate-bounce">
              <FaCompass />
            </div>
          </div>
        </div>

        {/* Text Details */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
          {t("notfoundTitle")}
        </h1>
        <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-8 max-w-sm mx-auto">
          {t("notfoundSub")}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 active:scale-98 text-white font-semibold text-sm transition-all duration-200 shadow-md shadow-green-200 flex items-center justify-center gap-2"
          >
            <FaHome className="text-base" />
            <span>{t("backHome")}</span>
          </Link>
          <Link
            to="/products"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 active:scale-98 text-gray-700 font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span>{t("browseCatalog")}</span>
            <span className="rtl:rotate-180">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
