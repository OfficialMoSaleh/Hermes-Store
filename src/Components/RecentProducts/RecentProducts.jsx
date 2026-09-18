import React, { useContext, useState } from "react";
import { FaHeart, FaStar, FaShoppingBag } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
import { BiLoaderCircle } from "react-icons/bi";
import { userContext } from "../Context/UserContext";
import { useTranslation } from "../Context/LanguageContext";
import swal from "sweetalert";

export default function RecentProducts({ product }) {
  const { addToCart, addToWishList, wishListDetails, removeItemFromWishList, isInWishlist } =
    useContext(CartContext);
  const { userData } = useContext(userContext);
  const { t } = useTranslation();
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isTogglingWishlist, setIsTogglingWishlist] = useState(false);
  const navigate = useNavigate();

  const productId = product?._id || product?.id;

  const isFav = isInWishlist
    ? isInWishlist(productId)
    : wishListDetails?.some((item) => (item?._id || item?.id || item) === productId);

  const toggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!userData) {
      swal({
        title: t("signInRequired"),
        text: t("signInPromptWish"),
        icon: "info",
        buttons: [t("continueBrowsing"), t("signIn")],
      }).then((willLogin) => {
        if (willLogin) {
          navigate("/login");
        }
      });
      return;
    }
    setIsTogglingWishlist(true);
    try {
      if (isFav) {
        await removeItemFromWishList(productId);
      } else {
        await addToWishList(productId);
      }
    } finally {
      setIsTogglingWishlist(false);
    }
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!userData) {
      swal({
        title: t("signInRequired"),
        text: t("signInPromptCart"),
        icon: "info",
        buttons: [t("continueBrowsing"), t("signIn")],
      }).then((willLogin) => {
        if (willLogin) {
          navigate("/login");
        }
      });
      return;
    }
    setIsAddingToCart(true);
    try {
      await addToCart(productId);
    } finally {
      setIsAddingToCart(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-3.5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative">
      {/* Wishlist Button */}
      <button
        onClick={toggleFavorite}
        disabled={isTogglingWishlist}
        title={isFav ? t("removeFromWishlist") : t("saveToWishlist")}
        className="w-9 h-9 rounded-full bg-white/95 backdrop-blur shadow-sm hover:shadow border border-gray-100 flex items-center justify-center absolute top-3 rtl:left-3 ltr:right-3 z-10 transition-transform active:scale-90"
      >
        {isTogglingWishlist ? (
          <BiLoaderCircle className="animate-spin text-sm text-gray-500" />
        ) : (
          <FaHeart
            className={`text-base transition-colors ${
              isFav ? "text-red-500" : "text-gray-300 group-hover:text-gray-400 hover:!text-red-500"
            }`}
          />
        )}
      </button>

      {/* Sale/New Badge */}
      <span className="absolute top-3 rtl:right-3 ltr:left-3 bg-orange-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md shadow-sm z-10">
        {t("newBadge")}
      </span>

      {/* Product Image & Info */}
      <Link to={`/productdetails/${productId}`} className="flex flex-col flex-1">
        <div className="w-full h-48 sm:h-52 flex items-center justify-center p-2 rounded-xl bg-gray-50/60 overflow-hidden mb-3">
          <img
            src={product.imageCover}
            alt={product.title}
            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="flex flex-col flex-1 justify-between">
          <div>
            <p className="text-main text-xs font-semibold uppercase tracking-wider mb-1 truncate">
              {product?.category?.name || product?.name || t("brandName")}
            </p>
            <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 h-10 mb-2 group-hover:text-blue-600 transition-colors leading-snug">
              {product.title}
            </h3>
          </div>

          <div className="flex items-center justify-between my-2">
            <span className="text-base font-bold text-gray-900">
              {product.price} <span className="text-xs font-medium text-gray-500">{t("egp")}</span>
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-gray-700 bg-amber-50 border border-amber-200/60 px-1.5 py-0.5 rounded">
              <FaStar className="text-amber-500 text-xs" />
              {product.ratingsAverage}
            </span>
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={isAddingToCart}
        className="w-full mt-2 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-sm hover:shadow disabled:opacity-50"
      >
        {isAddingToCart ? (
          <>
            <BiLoaderCircle className="animate-spin text-lg" />
            <span>{t("addingToCart")}</span>
          </>
        ) : (
          <>
            <FaShoppingBag className="text-xs" />
            <span>{t("addToCart")}</span>
          </>
        )}
      </button>
    </div>
  );
}
