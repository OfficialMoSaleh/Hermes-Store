import React, { useContext } from "react";
import { BiShoppingBag } from "react-icons/bi";
import { HiBars3BottomRight } from "react-icons/hi2";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { userContext } from "../Context/UserContext";
import { CartContext } from "../Context/CartContext";
import { useTranslation } from "../Context/LanguageContext";
import LanguageToggle from "./LanguageToggle";
import { ImExit } from "react-icons/im";
import { FaHeart, FaUser, FaBagShopping } from "react-icons/fa6";
import swal from "sweetalert";
import toast from "react-hot-toast";

const NAV_LINKS = [
  { to: "/", key: "navHome", end: true },
  { to: "/products", key: "navProducts" },
  { to: "/categories", key: "navCategories" },
  { to: "/brands", key: "navBrands" },
];

const Nav = ({ openNav }) => {
  const { userData, setUserData } = useContext(userContext);
  const navigate = useNavigate();
  const { numOfCartItems, wishlistCount, clearCartState } =
    useContext(CartContext);
  const { t, isRtl } = useTranslation();

  function logOut(event) {
    event.preventDefault();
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

  const handleCartClick = (e) => {
    if (!userData) {
      e.preventDefault();
      swal({
        title: t("signInRequired"),
        text: t("signInPromptCart"),
        icon: "info",
        buttons: [t("continueBrowsing"), t("signIn")],
      }).then((willLogin) => {
        if (willLogin) navigate("/login");
      });
    }
  };

  return (
    <div className="h-16 sm:h-20 container mx-auto px-3 sm:px-6 flex items-center justify-between">
      {/* Brand Logo */}
      <Link to="/" className="flex items-center gap-2 group shrink-0">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-green-700 to-green-500 text-white flex items-center justify-center shadow-md shadow-green-200 group-hover:scale-105 transition-transform duration-300">
          <FaBagShopping className="text-base sm:text-xl" />
        </div>
        <div className="flex flex-col">
          <span className="text-lg sm:text-2xl font-black text-gray-900 tracking-tight leading-none group-hover:text-green-600 transition-colors">
            Hermès<span className="text-green-600">.</span>
          </span>
          <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-gray-400 leading-tight">
            Store
          </span>
        </div>
      </Link>

      {/* Desktop Nav Links (Visible to all users on large screens) */}
      <ul className="hidden lg:flex items-center gap-1.5 xl:gap-2">
        {NAV_LINKS.map((link) => (
          <li key={link.key}>
            <NavLink
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `text-sm font-semibold px-3.5 py-2 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "text-green-700 bg-green-50 font-bold border border-green-200/80 shadow-xs"
                    : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
                }`
              }
            >
              {t(link.key)}
            </NavLink>
          </li>
        ))}
        {userData && (
          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `text-sm font-semibold px-3.5 py-2 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "text-green-700 bg-green-50 font-bold border border-green-200/80 shadow-xs"
                    : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
                }`
              }
            >
              {t("navProfile")}
            </NavLink>
          </li>
        )}
      </ul>

      {/* Action Buttons & Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {/* Language Switcher */}
        <LanguageToggle className="text-xs sm:text-sm" />

        {/* Wishlist Button (Hidden on phones, visible in drawer & tablet/desktop) */}
        {userData && (
          <Link
            to="/wishlist"
            title={t("navWishlist")}
            className="hidden sm:flex w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-500 border border-gray-200/80 items-center justify-center relative transition-all duration-200 shrink-0"
          >
            <FaHeart className="text-base sm:text-lg" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] sm:min-w-[20px] h-4.5 sm:h-5 px-1 flex items-center justify-center text-[10px] sm:text-[11px] font-extrabold text-white bg-red-500 rounded-full shadow-sm animate-pulse">
                {wishlistCount}
              </span>
            )}
          </Link>
        )}

        {/* Shopping Cart Button (Always visible on mobile & desktop) */}
        <Link
          to="/cart"
          onClick={handleCartClick}
          title={t("navCart")}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 flex items-center justify-center relative transition-all duration-200 shrink-0"
        >
          <BiShoppingBag className="text-xl sm:text-2xl" />
          {userData && numOfCartItems > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[18px] sm:min-w-[20px] h-4.5 sm:h-5 px-1 flex items-center justify-center text-[10px] sm:text-[11px] font-extrabold text-white bg-green-600 rounded-full shadow-sm">
              {numOfCartItems}
            </span>
          )}
        </Link>

        {/* User Account Controls (Desktop / Tablet) */}
        {userData ? (
          <div className="hidden md:flex items-center gap-2 rtl:pr-2 rtl:border-r ltr:pl-2 ltr:border-l border-gray-200">
            <Link
              to="/profile"
              title={t("navProfile")}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gray-900 hover:bg-blue-950 text-white flex items-center justify-center shadow-sm hover:scale-105 transition-all"
            >
              <FaUser className="text-xs sm:text-sm" />
            </Link>
            <button
              onClick={logOut}
              title={t("signOut")}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 flex items-center justify-center transition-all cursor-pointer"
            >
              <ImExit className="text-sm sm:text-base" />
            </button>
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <Link
              to="/login"
              className="px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-xl transition-all"
            >
              {t("signIn")}
            </Link>
            <Link
              to="/register"
              className="px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-white bg-green-600 hover:bg-green-700 active:scale-95 rounded-xl transition-all shadow-sm shadow-green-200"
            >
              {t("register")}
            </Link>
          </div>
        )}

        {/* Mobile Hamburger Button */}
        <button
          onClick={openNav}
          aria-label="Open mobile menu"
          className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition-colors shrink-0 active:scale-95 cursor-pointer"
        >
          <HiBars3BottomRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>
    </div>
  );
};

export default Nav;