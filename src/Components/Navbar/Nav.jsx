import React, { useContext } from "react";
import { BiShoppingBag } from "react-icons/bi";
import { HiBars3BottomRight } from "react-icons/hi2";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { userContext } from "../Context/UserContext";
import { CartContext } from "../Context/CartContext";
import { ImExit } from "react-icons/im";
import { FaHeart, FaUser, FaBagShopping } from "react-icons/fa6";
import swal from "sweetalert";
import toast from "react-hot-toast";

const NAV_LINKS = [
  { to: "/", key: "home", label: "Home", end: true },
  { to: "/products", key: "products", label: "Products" },
  { to: "/categories", key: "categories", label: "Categories" },
  { to: "/brands", key: "brands", label: "Brands" },
];

const Nav = ({ openNav }) => {
  const { userData, setUserData } = useContext(userContext);
  const navigate = useNavigate();
  const { numOfCartItems, wishlistCount, clearCartState } =
    useContext(CartContext);

  function logOut(event) {
    event.preventDefault();
    swal({
      title: "Confirm Logout",
      text: "Are you sure you want to sign out of your account?",
      icon: "warning",
      buttons: ["Cancel", "Sign Out"],
      dangerMode: true,
    }).then((willLogout) => {
      if (willLogout) {
        toast.success("Signed out successfully");
        localStorage.removeItem("userToken");
        localStorage.removeItem("userName");
        localStorage.removeItem("userEmail");
        setUserData(null);
        if (clearCartState) clearCartState();
        navigate("/login");
      }
    });
  }

  return (
    <div className="h-20 container mx-auto px-4 sm:px-6 flex items-center justify-between">
      {/* Brand Logo */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-green-700 to-green-500 text-white flex items-center justify-center shadow-md shadow-green-200 group-hover:scale-105 transition-transform duration-300">
          <FaBagShopping className="text-xl" />
        </div>
        <div className="flex flex-col">
          <span className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight leading-none group-hover:text-green-600 transition-colors">
            Hermès<span className="text-green-600">.</span>
          </span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 leading-tight">
            Store
          </span>
        </div>
      </Link>

      {/* Desktop Nav Links (Visible to all users) */}
      <ul className="hidden lg:flex items-center gap-2">
        {NAV_LINKS.map((link) => (
          <li key={link.key}>
            <NavLink
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "text-green-700 bg-green-50 font-bold border border-green-200/80 shadow-xs"
                    : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
                }`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
        {userData && (
          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "text-green-700 bg-green-50 font-bold border border-green-200/80 shadow-xs"
                    : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
                }`
              }
            >
              Profile
            </NavLink>
          </li>
        )}
      </ul>

      {/* Action Buttons & Profile/Auth */}
      <div className="flex items-center gap-2 sm:gap-3">
        {userData ? (
          <>
            {/* Wishlist Button */}
            <Link
              to="/wishlist"
              title="Wishlist"
              className="w-10 h-10 rounded-xl bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-500 border border-gray-200/80 flex items-center justify-center relative transition-all duration-200"
            >
              <FaHeart className="text-lg" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 flex items-center justify-center text-[11px] font-extrabold text-white bg-red-500 rounded-full shadow-sm animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Cart Button */}
            <Link
              to="/cart"
              title="Shopping Cart"
              className="w-10 h-10 rounded-xl bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 flex items-center justify-center relative transition-all duration-200"
            >
              <BiShoppingBag className="text-2xl" />
              {numOfCartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 flex items-center justify-center text-[11px] font-extrabold text-white bg-green-600 rounded-full shadow-sm">
                  {numOfCartItems}
                </span>
              )}
            </Link>

            {/* User Account Controls */}
            <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
              <Link
                to="/profile"
                title="My Account"
                className="w-10 h-10 rounded-xl bg-gray-900 hover:bg-blue-950 text-white flex items-center justify-center shadow-sm hover:scale-105 transition-all"
              >
                <FaUser className="text-sm" />
              </Link>
              <button
                onClick={logOut}
                title="Log Out"
                className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 flex items-center justify-center transition-all"
              >
                <ImExit className="text-base" />
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              to="/login"
              className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-xl transition-all"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-green-600 hover:bg-green-700 active:scale-95 rounded-xl transition-all shadow-sm shadow-green-200"
            >
              Register
            </Link>
          </div>
        )}

        <button
          onClick={openNav}
          aria-label="Open mobile menu"
          className="lg:hidden w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 flex items-center justify-center transition-colors ml-1"
        >
          <HiBars3BottomRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default Nav;