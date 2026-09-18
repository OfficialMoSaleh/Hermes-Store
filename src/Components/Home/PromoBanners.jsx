import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "../Context/LanguageContext";
import { FaArrowRight } from "react-icons/fa6";
import { HiSparkles } from "react-icons/hi2";
import bannerGrocery from "../../assets/images/grocery-banner-2.jpeg";
import bannerSlider from "../../assets/images/slider-2.jpeg";

export default function PromoBanners() {
  const { t, isRtl } = useTranslation();

  return (
    <div className="my-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Banner 1: Fashion & Apparel */}
      <div className="relative rounded-3xl overflow-hidden shadow-lg group min-h-[280px] sm:min-h-[320px] flex flex-col justify-end p-6 sm:p-8">
        <img
          src={bannerGrocery}
          alt="Fashion promo"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        <div className="relative z-10 space-y-3 max-w-md">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/90 text-white text-xs font-bold tracking-wider uppercase backdrop-blur-xs">
            <HiSparkles className="text-xs text-amber-300" />
            {t("promo1Badge")}
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
            {t("promo1Title")}
          </h3>
          <p className="text-gray-200 text-xs sm:text-sm leading-relaxed line-clamp-2">
            {t("promo1Desc")}
          </p>
          <div className="pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-gray-900 font-bold text-xs sm:text-sm hover:bg-green-500 hover:text-white transition-all duration-300 shadow-md group/btn"
            >
              <span>{t("promo1Btn")}</span>
              <FaArrowRight className="text-xs rtl:rotate-180 group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Banner 2: Technology & Smart Gear */}
      <div className="relative rounded-3xl overflow-hidden shadow-lg group min-h-[280px] sm:min-h-[320px] flex flex-col justify-end p-6 sm:p-8">
        <img
          src={bannerSlider}
          alt="Tech promo"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-slate-900/40 to-transparent" />

        <div className="relative z-10 space-y-3 max-w-md">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/90 text-white text-xs font-bold tracking-wider uppercase backdrop-blur-xs">
            <HiSparkles className="text-xs text-amber-300" />
            {t("promo2Badge")}
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
            {t("promo2Title")}
          </h3>
          <p className="text-gray-200 text-xs sm:text-sm leading-relaxed line-clamp-2">
            {t("promo2Desc")}
          </p>
          <div className="pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-gray-900 font-bold text-xs sm:text-sm hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-md group/btn"
            >
              <span>{t("promo2Btn")}</span>
              <FaArrowRight className="text-xs rtl:rotate-180 group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
