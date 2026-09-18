import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useTranslation } from "../Context/LanguageContext";
import {
  FaCreditCard,
  FaMoneyBillWave,
  FaShieldAlt,
  FaTruck,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { t, isRtl } = useTranslation();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error(isRtl ? "يرجى إدخال بريد إلكتروني صحيح" : "Please enter a valid email address");
      return;
    }
    toast.success(t("footerSubscribed"));
    setEmail("");
  };

  return (
    <footer className="bg-slate-900 text-gray-300 pt-14 pb-8 mt-20 border-t border-slate-800">
      <div className="container mx-auto px-4">
        {/* Top Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-slate-800 text-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-green-600/10 border border-green-500/20 text-green-500 flex items-center justify-center text-xl shrink-0">
              <FaTruck />
            </div>
            <div>
              <h4 className="font-bold text-white">{isRtl ? "توصيل سريع" : "Fast Delivery"}</h4>
              <p className="text-gray-400 text-xs mt-0.5">{isRtl ? "شحن آمن وموثوق لكافة المحافظات" : "Reliable shipping nationwide"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center text-xl shrink-0">
              <FaShieldAlt />
            </div>
            <div>
              <h4 className="font-bold text-white">{isRtl ? "دفع آمن 100%" : "Secure Checkout"}</h4>
              <p className="text-gray-400 text-xs mt-0.5">{isRtl ? "معاملات مشفرة ومحمية بالكامل" : "100% encrypted & protected"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-600/10 border border-amber-500/20 text-amber-400 flex items-center justify-center text-xl shrink-0">
              <FaMoneyBillWave />
            </div>
            <div>
              <h4 className="font-bold text-white">{isRtl ? "الدفع عند الاستلام" : "Cash on Delivery"}</h4>
              <p className="text-gray-400 text-xs mt-0.5">{isRtl ? "ادفع نقداً بعد فحص شحنتك" : "Pay upon package arrival"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/10 border border-purple-500/20 text-purple-400 flex items-center justify-center text-xl shrink-0">
              <FaCreditCard />
            </div>
            <div>
              <h4 className="font-bold text-white">{isRtl ? "بطاقات الدفع الإلكتروني" : "Credit & Debit Cards"}</h4>
              <p className="text-gray-400 text-xs mt-0.5">{isRtl ? "فيزا وماستركارد وميزة" : "Visa, Mastercard accepted"}</p>
            </div>
          </div>
        </div>

        {/* Middle Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <h2 className="text-2xl font-black tracking-wider text-white uppercase">
                {isRtl ? "هيرميس" : "Hermès"} <span className="text-green-500">{isRtl ? "ستور" : "Store"}</span>
              </h2>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              {t("footerAbout")}
            </p>
            <div className="pt-2">
              <p className="text-xs text-gray-500">
                {isRtl ? "خدمة العملاء:" : "Customer Support:"} <span className="text-gray-300 font-medium ltr:inline-block" dir="ltr">+20 100 000 0000</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              {t("footerQuickLinks")}
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-green-400 transition-colors">
                  {t("navHome")}
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-green-400 transition-colors">
                  {t("navProducts")}
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-green-400 transition-colors">
                  {t("navCategories")}
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-green-400 transition-colors">
                  {t("navBrands")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Account */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              {isRtl ? "الحساب والطلبات" : "Account & Orders"}
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/profile" className="hover:text-green-400 transition-colors">
                  {t("navProfile")}
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-green-400 transition-colors">
                  {t("navCart")}
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-green-400 transition-colors">
                  {t("navWishlist")}
                </Link>
              </li>
              <li>
                <Link to="/allorders" className="hover:text-green-400 transition-colors">
                  {t("navOrders")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              {t("footerSubscribe")}
            </h3>
            <p className="text-xs text-gray-400">
              {t("footerSubscribeSub")}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <FaEnvelope className="absolute rtl:right-3 ltr:left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("footerEmailPlaceholder")}
                  className="w-full rtl:pr-9 rtl:pl-3 ltr:pl-9 ltr:pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white outline-none focus:border-green-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl text-xs transition-colors shadow-sm"
              >
                {t("footerSubscribeBtn")}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            {t("footerRights")}
          </p>
          <div className="flex items-center gap-6">
            <span className="hover:text-gray-400 cursor-pointer">{isRtl ? "سياسة الخصوصية" : "Privacy Policy"}</span>
            <span className="hover:text-gray-400 cursor-pointer">{isRtl ? "شروط الخدمة" : "Terms of Service"}</span>
            <span className="hover:text-gray-400 cursor-pointer">{isRtl ? "سياسة الشحن" : "Shipping Policy"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}