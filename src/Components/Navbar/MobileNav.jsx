import React, { useContext, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { userContext } from "../Context/UserContext";
import { CartContext } from "../Context/CartContext";
import { useTranslation } from "../Context/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import {
  FaHouse,
  FaBagShopping,
  FaLayerGroup,
  FaTags,
  FaUser,
  FaHeart,
  FaArrowRightFromBracket,
  FaXmark,
  FaCartShopping,
  FaReceipt,
  FaChevronRight,
  FaShieldHalved,
} from "react-icons/fa6";
import swal from "sweetalert";
import toast from "react-hot-toast";

const PUBLIC_LINKS = [
  { to: "/", key: "navHome", icon: FaHouse, end: true },
  { to: "/products", key: "navProducts", icon: FaBagShopping },
  { to: "/categories", key: "navCategories", icon: FaLayerGroup },
  { to: "/brands", key: "navBrands", icon: FaTags },
];

const MobileNav = ({ closeNav, showNav }) => {
  const { userData, setUserData } = useContext(userContext);
  const { numOfCartItems, wishlistCount, clearCartState } =
    useContext(CartContext);
  const { t, isRtl } = useTranslation();
  const navigate = useNavigate();

  // Prevent background scrolling and handle Esc key when mobile drawer is open
  useEffect(() => {
    if (showNav) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e) => {
        if (e.key === "Escape") closeNav();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [showNav, closeNav]);

  function logOut(e) {
    e.preventDefault();
    closeNav();
    swal({
      title: t("confirmLogoutTitle"),
      text: t("confirmLogoutText"),
      icon: "warning",
      buttons: [t("cancel"), t("signOut")],
      dangerMode: true,
    }).then((willLogout) => {
      if (willLogout) {
        toast.success(isRtl ? "تم تسجيل الخروج بنجاح" : "Signed out successfully");
        localStorage.removeItem("userToken");
        localStorage.removeItem("userName");
        localStorage.removeItem("userEmail");
        setUserData(null);
        if (clearCartState) clearCartState();
        navigate("/login");
      }
    });
  }

  const storedName = localStorage.getItem("userName") || (isRtl ? "العميل المميز" : "Valued Customer");
  const storedEmail = localStorage.getItem("userEmail") || "";

  return createPortal(
    <>
      {/* Backdrop */}
      <div
        onClick={closeNav}
        aria-hidden="true"
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-[9998] transition-opacity duration-300 ${
          showNav ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <aside
        aria-hidden={!showNav}
        className={`fixed top-0 bottom-0 ${
          isRtl ? "left-0" : "right-0"
        } w-[84%] max-w-xs sm:max-w-sm h-full h-[100dvh] bg-white z-[9999] shadow-2xl transition-transform duration-300 ease-out flex flex-col justify-between ${
          showNav
            ? "translate-x-0 pointer-events-auto"
            : isRtl
            ? "-translate-x-full pointer-events-none"
            : "translate-x-full pointer-events-none"
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <Link to="/" onClick={closeNav} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-green-700 to-green-500 text-white flex items-center justify-center shadow-md shadow-green-200">
              <FaBagShopping className="text-base" />
            </div>
            <div>
              <span className="text-lg font-black text-gray-900 tracking-tight">
                Hermès<span className="text-green-600">.</span>
              </span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <LanguageToggle className="text-xs px-2.5 py-1" />
            <button
              onClick={closeNav}
              aria-label="Close menu"
              className="w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 active:scale-90 text-gray-700 flex items-center justify-center transition-all cursor-pointer"
            >
              <FaXmark className="text-base" />
            </button>
          </div>
        </div>

        {/* Drawer Body Links */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6">
          {/* User Status Card at Top of Drawer */}
          {userData && (
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-green-50 via-emerald-50/50 to-gray-50 border border-green-200/80 flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-green-600 text-white font-black flex items-center justify-center text-base shadow-sm shrink-0">
                {storedName.charAt(0).toUpperCase()}
              </div>
              <div className="truncate flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-bold text-gray-900 truncate">
                    {storedName}
                  </p>
                  <FaShieldHalved className="text-[10px] text-green-600 shrink-0" />
                </div>
                {storedEmail ? (
                  <p className="text-[11px] text-gray-500 truncate mt-0.5">
                    {storedEmail}
                  </p>
                ) : (
                  <span className="text-[10px] text-green-700 font-semibold bg-green-100/80 px-2 py-0.5 rounded-full inline-block mt-0.5">
                    {isRtl ? "عضو هيرميس المميز" : "Hermès Member"}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Main Store Navigation */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2 px-2">
              {t("exploreStore")}
            </span>
            <ul className="space-y-1.5">
              {PUBLIC_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.key}>
                    <NavLink
                      to={link.to}
                      end={link.end}
                      onClick={closeNav}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all ${
                          isActive
                            ? "bg-green-600 text-white font-bold shadow-md shadow-green-200"
                            : "text-gray-700 hover:bg-gray-50 hover:text-green-600 active:scale-98"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className="flex items-center gap-3">
                            <Icon
                              className={`text-base ${
                                isActive ? "text-white" : "text-gray-400"
                              }`}
                            />
                            <span>{t(link.key)}</span>
                          </div>
                          <FaChevronRight
                            className={`text-xs rtl:rotate-180 opacity-60 ${
                              isActive ? "text-white" : "text-gray-400"
                            }`}
                          />
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Account / Shopping Navigation (Only for Logged In Users) */}
          {userData && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2 px-2">
                {t("myShopping")}
              </span>
              <ul className="space-y-1.5">
                <li>
                  <Link
                    to="/cart"
                    onClick={closeNav}
                    className="flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all active:scale-98"
                  >
                    <div className="flex items-center gap-3">
                      <FaCartShopping className="text-base text-green-600" />
                      <span>{t("navCart")}</span>
                    </div>
                    {numOfCartItems > 0 && (
                      <span className="px-2.5 py-0.5 text-xs font-bold text-white bg-green-600 rounded-full shadow-xs">
                        {numOfCartItems}
                      </span>
                    )}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/wishlist"
                    onClick={closeNav}
                    className="flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all active:scale-98"
                  >
                    <div className="flex items-center gap-3">
                      <FaHeart className="text-base text-red-500" />
                      <span>{t("navWishlist")}</span>
                    </div>
                    {wishlistCount > 0 && (
                      <span className="px-2.5 py-0.5 text-xs font-bold text-white bg-red-500 rounded-full shadow-xs">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/profile"
                    onClick={closeNav}
                    className="flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all active:scale-98"
                  >
                    <div className="flex items-center gap-3">
                      <FaUser className="text-base text-blue-600" />
                      <span>{t("navProfile")}</span>
                    </div>
                    <FaChevronRight className="text-xs rtl:rotate-180 text-gray-400" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/allorders"
                    onClick={closeNav}
                    className="flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold text-gray-700 hover:bg-amber-50 hover:text-amber-700 transition-all active:scale-98"
                  >
                    <div className="flex items-center gap-3">
                      <FaReceipt className="text-base text-amber-600" />
                      <span>{t("navOrders")}</span>
                    </div>
                    <FaChevronRight className="text-xs rtl:rotate-180 text-gray-400" />
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Drawer Footer / Auth Section */}
        <div className="p-4 sm:p-5 border-t border-gray-100 bg-gray-50/70">
          {userData ? (
            <button
              onClick={logOut}
              className="w-full py-3 px-4 rounded-2xl bg-white hover:bg-red-50 active:scale-98 text-red-600 border border-red-200 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-2xs cursor-pointer"
            >
              <FaArrowRightFromBracket className="rtl:rotate-180" />
              <span>{t("signOut")}</span>
            </button>
          ) : (
            <div className="space-y-2.5">
              <Link
                to="/login"
                onClick={closeNav}
                className="w-full py-3 px-4 rounded-2xl bg-white hover:bg-gray-100 active:scale-98 text-gray-800 border border-gray-200 text-xs sm:text-sm font-bold flex items-center justify-center transition-all shadow-2xs"
              >
                {t("signIn")}
              </Link>
              <Link
                to="/register"
                onClick={closeNav}
                className="w-full py-3 px-4 rounded-2xl bg-green-600 hover:bg-green-700 active:scale-98 text-white text-xs sm:text-sm font-bold flex items-center justify-center transition-all shadow-sm shadow-green-200"
              >
                {t("register")}
              </Link>
            </div>
          )}
        </div>
      </aside>
    </>,
    document.body
  );
};

export default MobileNav;
