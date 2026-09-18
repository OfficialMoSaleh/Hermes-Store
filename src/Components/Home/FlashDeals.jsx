import React, { useEffect, useState } from "react";
import { useTranslation } from "../Context/LanguageContext";
import { FaFire, FaClock, FaBolt, FaArrowRight } from "react-icons/fa6";
import RecentProducts from "../RecentProducts/RecentProducts";
import { Link } from "react-router-dom";

export default function FlashDeals({ products = [] }) {
  const { t, isRtl } = useTranslation();

  // 12-hour countdown timer logic
  const [timeLeft, setTimeLeft] = useState({
    hours: 11,
    minutes: 45,
    seconds: 20,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        }
        if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        }
        if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Filter top 5 deals or high rating products
  const dealProducts = products.slice(3, 8);

  if (!dealProducts.length) return null;

  return (
    <div className="my-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 via-red-500/5 to-emerald-500/10 border border-amber-200/60 shadow-sm relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute -top-24 rtl:-left-24 ltr:-right-24 w-60 h-60 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

      {/* Header with Title & Live Countdown Timer */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-amber-200/50 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm animate-pulse">
              <FaFire className="text-amber-300" />
              {t("offBadge")}
            </span>
            <span className="text-xs font-bold text-amber-700 bg-amber-100/80 px-2.5 py-0.5 rounded-full">
              Flash Sale
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            {t("flashDealsTitle")}
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm mt-1 max-w-xl">
            {t("flashDealsSub")}
          </p>
        </div>

        {/* Countdown Box */}
        <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-xs border border-amber-200 self-start md:self-auto">
          <div className="flex items-center gap-2 text-amber-600 font-bold text-xs">
            <FaClock className="text-base" />
            <span>{t("endsIn")}</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-900 font-mono font-black text-base sm:text-lg" dir="ltr">
            <div className="bg-gray-900 text-white px-2.5 py-1 rounded-xl text-center min-w-[36px]">
              {String(timeLeft.hours).padStart(2, "0")}
            </div>
            <span>:</span>
            <div className="bg-gray-900 text-white px-2.5 py-1 rounded-xl text-center min-w-[36px]">
              {String(timeLeft.minutes).padStart(2, "0")}
            </div>
            <span>:</span>
            <div className="bg-red-600 text-white px-2.5 py-1 rounded-xl text-center min-w-[36px]">
              {String(timeLeft.seconds).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>

      {/* Deals Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
        {dealProducts.map((product) => (
          <RecentProducts key={product._id || product.id} product={product} />
        ))}
      </div>

      {/* Footer Link */}
      <div className="mt-8 text-center">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gray-900 hover:bg-black text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow active:scale-95"
        >
          <span>{t("browseCatalog")}</span>
          <FaArrowRight className="text-xs rtl:rotate-180" />
        </Link>
      </div>
    </div>
  );
}
