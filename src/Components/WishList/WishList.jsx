import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../Context/CartContext";
import { FaHeart, FaStar, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import emptyWishList from "../../assets/images/empty-whislist.jpg";
import { BiLoaderCircle } from "react-icons/bi";
import { useTranslation } from "../Context/LanguageContext";

export default function WishList() {
  const {
    getWishListItems,
    addToCart,
    removeItemFromWishList,
    wishListDetails,
  } = useContext(CartContext);
  const { t } = useTranslation();

  const [loading, setLoading] = useState(true);
  const [loadingItems, setLoadingItems] = useState([]); // Track loading for "Add to Cart"
  const [removingItems, setRemovingItems] = useState([]); // Track loading for removing from wishlist

  useEffect(() => {
    const fetchWishList = async () => {
      try {
        await getWishListItems();
      } catch (error) {
        console.error("Error fetching wishlist:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWishList();
  }, [getWishListItems]);

  const handleAddToCart = async (itemId) => {
    setLoadingItems((prev) => [...prev, itemId]);
    try {
      await addToCart(itemId);
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setLoadingItems((prev) => prev.filter((id) => id !== itemId));
    }
  };

  const handleRemoveFromWishlist = async (itemId) => {
    setRemovingItems((prev) => [...prev, itemId]);
    try {
      await removeItemFromWishList(itemId);
    } catch (error) {
      console.error("Error removing from wishlist:", error);
    } finally {
      setRemovingItems((prev) => prev.filter((id) => id !== itemId));
    }
  };

  return (
    <div className="container mx-auto my-8 px-4 min-h-[70vh]">
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <BiLoaderCircle className="animate-spin text-5xl text-blue-500" />
        </div>
      ) : wishListDetails?.length > 0 ? (
        <>
          <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
                {t("wishlistTitle")}
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                {t("wishlistSub")}
              </p>
            </div>
            <span className="px-3.5 py-1.5 bg-red-50 text-red-600 border border-red-200 rounded-full text-xs sm:text-sm font-bold">
              {wishListDetails.length}{" "}
              {wishListDetails.length === 1
                ? t("itemCount_one")
                : t("itemCount_other")}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {wishListDetails.map((item) => {
              const itemId = item._id || item.id;
              const isLoadingAdd = loadingItems.includes(itemId);
              const isLoadingRemove = removingItems.includes(itemId);

              return (
                <div
                  key={itemId}
                  className="bg-white rounded-2xl p-3 sm:p-4 border border-gray-100 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-300 flex flex-col justify-between relative group"
                >
                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemoveFromWishlist(itemId)}
                    disabled={isLoadingRemove}
                    title={t("removeFromWishlist")}
                    className="absolute top-4 rtl:left-4 ltr:right-4 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm shadow-md border border-gray-100 flex items-center justify-center text-red-500 hover:bg-red-50 hover:scale-110 active:scale-95 transition-all duration-200"
                  >
                    {isLoadingRemove ? (
                      <BiLoaderCircle className="animate-spin text-sm" />
                    ) : (
                      <FaHeart className="text-sm fill-red-500" />
                    )}
                  </button>

                  <Link to={`/productdetails/${itemId}`} className="block">
                    <div className="w-full h-44 sm:h-52 bg-gray-50/50 rounded-xl overflow-hidden flex items-center justify-center p-2 mb-3">
                      <img
                        src={item.imageCover}
                        alt={item.title}
                        className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-green-600 block mb-1">
                      {item.category?.name || item.name || t("brandName")}
                    </span>
                    <h2 className="font-semibold text-gray-800 text-xs sm:text-sm line-clamp-2 h-9 mb-2 group-hover:text-green-600 transition-colors">
                      {item.title}
                    </h2>
                    <div className="flex items-center justify-between my-2">
                      <span className="text-sm sm:text-base font-bold text-gray-900">
                        {item.price} <span className="text-xs text-gray-500 font-normal">{t("egp")}</span>
                      </span>
                      <span className="flex items-center gap-1 text-xs font-semibold bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200">
                        <FaStar className="text-amber-500 text-[10px]" />
                        {item.ratingsAverage}
                      </span>
                    </div>
                  </Link>

                  <button
                    className="flex justify-center items-center bg-green-600 hover:bg-green-700 active:scale-98 w-full py-2 sm:py-2.5 mt-3 text-white font-semibold text-xs sm:text-sm rounded-xl transition-all duration-200 shadow-sm hover:shadow disabled:opacity-50"
                    onClick={() => handleAddToCart(itemId)}
                    disabled={isLoadingAdd}
                  >
                    {isLoadingAdd ? (
                      <BiLoaderCircle className="animate-spin text-lg" />
                    ) : (
                      t("addToCart")
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="flex justify-center items-center flex-col gap-3 my-12 text-center max-w-md mx-auto">
          <img
            className="w-full max-w-xs h-56 object-contain"
            src={emptyWishList}
            alt="empty wishlist"
          />
          <h2 className="text-2xl font-bold text-gray-800">
            {t("emptyWishlistTitle")}
          </h2>
          <p className="text-gray-500 text-sm">
            {t("emptyWishlistSub")}
          </p>
          <Link
            to="/products"
            className="mt-4 px-8 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition-colors duration-200 text-sm shadow-md"
          >
            {t("discoverProducts")}
          </Link>
        </div>
      )}
    </div>
  );
}

