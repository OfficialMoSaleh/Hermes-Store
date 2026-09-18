import React, { useState } from "react";
import { useTranslation } from "../Context/LanguageContext";
import { FaCrown, FaCopy, FaCheck, FaGift } from "react-icons/fa6";
import toast from "react-hot-toast";

export default function VIPClubBanner() {
  const { t, isRtl } = useTranslation();
  const [copied, setCopied] = useState(false);
  const promoCode = "HERMES10";

  const handleCopy = () => {
    navigator.clipboard.writeText(promoCode);
    setCopied(true);
    toast.success(isRtl ? "تم نسخ كود الخصم (HERMES10) بنجاح!" : "Promo code HERMES10 copied!");
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="my-16 relative rounded-3xl bg-gradient-to-r from-gray-900 via-emerald-950 to-slate-900 text-white p-8 sm:p-12 overflow-hidden shadow-xl border border-emerald-900/50">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left Info */}
        <div className="space-y-3 text-center lg:text-left rtl:lg:text-right max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
            <FaCrown className="text-sm" />
            <span>VIP Rewards</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
            {t("vipTitle")}
          </h2>
          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
            {t("vipSub")}
          </p>
        </div>

        {/* Right Code Box */}
        <div className="bg-white/10 backdrop-blur-md p-5 sm:p-6 rounded-2xl border border-white/20 flex flex-col sm:flex-row items-center gap-4 shrink-0 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-amber-400 text-gray-900 flex items-center justify-center text-xl shrink-0 shadow-md">
              <FaGift />
            </div>
            <div>
              <span className="text-[11px] uppercase font-bold text-gray-300 block">
                {t("vipCodeText")}
              </span>
              <span className="text-xl sm:text-2xl font-mono font-black text-amber-300 tracking-wider" dir="ltr">
                {promoCode}
              </span>
            </div>
          </div>

          <button
            onClick={handleCopy}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all duration-200 active:scale-95 shadow-sm ${
              copied
                ? "bg-green-600 text-white"
                : "bg-white hover:bg-gray-100 text-gray-900"
            }`}
          >
            {copied ? (
              <>
                <FaCheck className="text-xs" />
                <span>{t("vipCopied")}</span>
              </>
            ) : (
              <>
                <FaCopy className="text-xs" />
                <span>{t("vipCopyCode")}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
