import React from "react";
import { useTranslation } from "../Context/LanguageContext";
import { FaStar, FaQuoteRight, FaCircleCheck } from "react-icons/fa6";

export default function CustomerReviews() {
  const { t } = useTranslation();

  const reviews = [
    {
      nameKey: "review1Name",
      cityKey: "review1City",
      textKey: "review1Text",
      initial: "A",
      rating: 5,
      accent: "from-emerald-600 to-teal-700",
    },
    {
      nameKey: "review2Name",
      cityKey: "review2City",
      textKey: "review2Text",
      initial: "S",
      rating: 5,
      accent: "from-blue-600 to-indigo-700",
    },
    {
      nameKey: "review3Name",
      cityKey: "review3City",
      textKey: "review3Text",
      initial: "O",
      rating: 5,
      accent: "from-amber-600 to-orange-700",
    },
  ];

  return (
    <div className="my-16">
      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold text-green-700 uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full border border-green-200">
          Social Proof
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2">
          {t("reviewsTitle")}
        </h2>
        <p className="text-gray-500 text-xs sm:text-sm mt-1.5 leading-relaxed">
          {t("reviewsSub")}
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative group"
          >
            <div className="text-gray-100 text-4xl absolute top-6 rtl:left-6 ltr:right-6 pointer-events-none group-hover:text-green-50 transition-colors">
              <FaQuoteRight />
            </div>

            <div>
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-amber-400 text-sm mb-4">
                {[...Array(rev.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">
                "{t(rev.textKey)}"
              </p>
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-3.5 pt-4 border-t border-gray-100">
              <div
                className={`w-11 h-11 rounded-2xl bg-gradient-to-tr ${rev.accent} text-white font-bold flex items-center justify-center text-sm shadow-xs shrink-0`}
              >
                {rev.initial}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-gray-900 text-sm">
                    {t(rev.nameKey)}
                  </h4>
                  <FaCircleCheck className="text-green-500 text-xs" title={t("verifiedBuyer")} />
                </div>
                <p className="text-gray-400 text-xs flex items-center gap-1.5">
                  <span>{t(rev.cityKey)}</span>
                  <span>•</span>
                  <span className="text-green-600 font-medium">{t("verifiedBuyer")}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
