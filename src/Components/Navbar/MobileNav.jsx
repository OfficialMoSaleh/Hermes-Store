import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { userContext } from "../Context/UserContext";
import { CartContext } from "../Context/CartContext";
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
} from "react-icons/fa6";
import swal from "sweetalert";
import toast from "react-hot-toast";

const PUBLIC_LINKS = [
  { to: "/", key: "home", label: "Home", icon: FaHouse, end: true },
  { to: "/products", key: "products", label: "All Products", icon: FaBagShopping },
  { to: "/categories", key: "categories", label: "Categories", icon: FaLayerGroup },
  { to: "/brands", key: "brands", label: "Brands", icon: FaTags },
];

const MobileNav = ({ closeNav, showNav }) => {
  const { userData, setUserData } = useContext(userContext);
  const { numOfCartItems, wishlistCount, clearCartState } =
    useContext(CartContext);
  const navigate = useNavigate();

  function logOut(e) {
    e.preventDefault();
    closeNav();
    swal({
      title: "Confirm Logout",
      text: "Are you sure you want to sign out?",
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

  const storedName = localStorage.getItem("userName") || "Valued Customer";
  const storedEmail = localStorage.getItem("userEmail") || "";

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeNav}
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-[1001] transition-opacity duration-300 ${
          showNav ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-[1002] shadow-2xl transition-transform duration-300 flex flex-col justify-between ${
          showNav ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <Link to="/" onClick={closeNav} className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-green-700 to-green-500 text-white flex items-center justify-center shadow-md shadow-green-200">
              <FaBagShopping className="text-lg" />
            </div>
            <div>
              <span className="text-xl font-black text-gray-900 tracking-tight">
                Hermès<span className="text-green-600">.</span>
              </span>
            </div>
          </Link>
          <button
            onClick={closeNav}
            aria-label="Close menu"
            className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
          >
            <FaXmark className="text-lg" />
          </button>
        </div>

        {/* Drawer Body Links */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Main Navigation */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2 px-2">
              Explore Store
            </span>
            <ul className="space-y-1">
              {PUBLIC_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.key}>
                    <NavLink
                      to={link.to}
                      end={link.end}
                      onClick={closeNav}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all ${
                          isActive
                            ? "bg-green-50 text-green-700 font-bold border border-green-200/70"
                            : "text-gray-700 hover:bg-gray-50 hover:text-green-600"
                        }`
                      }
                    >
                      <Icon className="text-base text-gray-500" />
                      <span>{link.label}</span>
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
                My Shopping
              </span>
              <ul className="space-y-1">
                <li>
                  <Link
                    to="/cart"
                    onClick={closeNav}
                    className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <FaCartShopping className="text-base text-green-600" />
                      <span>Shopping Cart</span>
                    </div>
                    {numOfCartItems > 0 && (
                      <span className="px-2 py-0.5 text-xs font-bold text-white bg-green-600 rounded-full">
                        {numOfCartItems}
                      </span>
                    )}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/wishlist"
                    onClick={closeNav}
                    className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-red-500 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <FaHeart className="text-base text-red-500" />
                      <span>Wishlist</span>
                    </div>
                    {wishlistCount > 0 && (
                      <span className="px-2 py-0.5 text-xs font-bold text-white bg-red-500 rounded-full">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/profile"
                    onClick={closeNav}
                    className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-all"
                  >
                    <FaUser className="text-base text-blue-600" />
                    <span>My Profile</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/allorders"
                    onClick={closeNav}
                    className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-all"
                  >
                    <FaReceipt className="text-base text-amber-600" />
                    <span>Order History</span>
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Drawer Footer / Auth Section */}
        <div className="p-5 border-t border-gray-100 bg-gray-50/70">
          {userData ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3 px-2">
                <div className="w-10 h-10 rounded-full bg-green-600 text-white font-bold flex items-center justify-center text-sm shadow-xs">
                  {storedName.charAt(0).toUpperCase()}
                </div>
                <div className="truncate flex-1">
                  <p className="text-xs font-bold text-gray-900 truncate">
                    {storedName}
                  </p>
                  {storedEmail && (
                    <p className="text-[11px] text-gray-500 truncate">
                      {storedEmail}
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={logOut}
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-red-50 text-red-600 border border-red-200 text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-2xs"
              >
                <FaArrowRightFromBracket />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <Link
                to="/login"
                onClick={closeNav}
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-gray-100 text-gray-800 border border-gray-200 text-xs sm:text-sm font-bold flex items-center justify-center transition-colors shadow-2xs"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={closeNav}
                className="w-full py-2.5 px-4 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center transition-colors shadow-sm shadow-green-200"
              >
                Create an Account
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MobileNav;