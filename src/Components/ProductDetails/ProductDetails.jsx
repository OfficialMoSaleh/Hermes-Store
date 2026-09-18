import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  FaHeart,
  FaStar,
  FaShoppingBag,
  FaTruck,
  FaUndo,
  FaShieldAlt,
} from "react-icons/fa";
import Spinner from "../Spinner/Spinner";
import { CartContext } from "../Context/CartContext";
import { userContext } from "../Context/UserContext";
import { useTranslation } from "../Context/LanguageContext";
import { BiLoaderCircle } from "react-icons/bi";
import RecentProducts from "../RecentProducts/RecentProducts";
import swal from "sweetalert";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, isRtl } = useTranslation();

  const [productDetails, setProductDetails] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [isTogglingWishlist, setIsTogglingWishlist] = useState(false);

  const { addToCart, addToWishList, wishListDetails, removeItemFromWishList, isInWishlist } =
    useContext(CartContext);
  const { userData } = useContext(userContext);

  async function fetchProductData() {
    setLoading(true);
    try {
      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/products/${id}`
      );
      const prod = data.data;
      setProductDetails(prod);
      setSelectedImage(prod?.imageCover || prod?.images?.[0] || "");

      // Fetch related products in the same category
      if (prod?.category?._id || prod?.category?.name) {
        const relatedRes = await axios.get(
          `https://ecommerce.routemisr.com/api/v1/products`
        );
        const allProds = relatedRes.data.data;
        const related = allProds
          .filter(
            (p) =>
              (p.category?.name === prod.category?.name ||
                p.category?._id === prod.category?._id) &&
              (p._id !== id && p.id !== id)
          )
          .slice(0, 5);
        setRelatedProducts(related);
      }
    } catch (error) {
      console.error("Error fetching product details:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProductData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const productId = productDetails?._id || productDetails?.id;

  const isFav = isInWishlist
    ? isInWishlist(productId)
    : wishListDetails?.some(
        (item) => (item?._id || item?.id || item) === productId
      );

  const toggleFavorite = async () => {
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

  const handleAddToCart = async () => {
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
    setAddingToCart(true);
    try {
      await addToCart(productId);
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!productDetails) {
    return (
      <div className="container mx-auto my-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800">{t("productNotFound")}</h2>
        <Link
          to="/products"
          className="mt-4 inline-block px-6 py-2.5 rounded-xl bg-green-600 text-white font-semibold"
        >
          {t("browseCatalog")}
        </Link>
      </div>
    );
  }

  const galleryImages = [
    productDetails.imageCover,
    ...(productDetails.images || []),
  ].filter(Boolean);
  // remove duplicates
  const uniqueImages = [...new Set(galleryImages)];

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Breadcrumbs */}
      <nav className="text-xs sm:text-sm text-gray-500 mb-6 flex items-center gap-2 flex-wrap">
        <Link to="/" className="hover:text-green-600 transition-colors">
          {t("navHome")}
        </Link>
        <span>/</span>
        <Link to="/products" className="hover:text-green-600 transition-colors">
          {t("navProducts")}
        </Link>
        <span>/</span>
        <span className="text-gray-800 font-medium truncate max-w-xs">
          {productDetails.title}
        </span>
      </nav>

      {/* Main Details Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
        {/* Left Column: Gallery */}
        <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails */}
          {uniqueImages.length > 1 && (
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto max-h-[460px] scrollbar-thin py-1 sm:py-0">
              {uniqueImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 p-1 bg-gray-50/50 shrink-0 transition-all ${
                    selectedImage === img
                      ? "border-green-600 shadow-md scale-105"
                      : "border-gray-200 hover:border-gray-300 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`thumbnail ${index}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Main Large Image */}
          <div className="flex-1 bg-gray-50/60 rounded-2xl p-4 sm:p-8 flex items-center justify-center min-h-[350px] sm:min-h-[450px] relative border border-gray-100">
            <img
              src={selectedImage || productDetails.imageCover}
              alt={productDetails.title}
              className="max-h-[400px] w-auto object-contain transition-all duration-300 drop-shadow-md"
            />
            <span className="absolute top-4 rtl:right-4 ltr:left-4 bg-orange-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
              {t("inStock")}
            </span>
          </div>
        </div>

        {/* Right Column: Details & Actions */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div>
            {/* Category & Brand Tag */}
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-green-700 bg-green-50 px-3 py-1 rounded-lg border border-green-200">
                {productDetails.category?.name || t("brandName")}
              </span>

              {/* Wishlist Button */}
              <button
                onClick={toggleFavorite}
                disabled={isTogglingWishlist}
                className="w-10 h-10 rounded-full border border-gray-200 hover:border-red-300 flex items-center justify-center bg-white shadow-sm hover:scale-105 transition-all"
                title={isFav ? t("removeFromWishlist") : t("saveToWishlist")}
              >
                {isTogglingWishlist ? (
                  <BiLoaderCircle className="animate-spin text-gray-500" />
                ) : (
                  <FaHeart
                    className={`text-lg transition-colors ${
                      isFav ? "text-red-500" : "text-gray-300 hover:text-red-500"
                    }`}
                  />
                )}
              </button>
            </div>

            {/* Title */}
            <h1 className="text-xl sm:text-3xl font-bold text-gray-900 leading-snug mb-3">
              {productDetails.title}
            </h1>

            {/* Ratings & Brand */}
            <div className="flex items-center gap-4 text-sm pb-4 border-b border-gray-100 flex-wrap">
              <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                <FaStar className="text-amber-500 text-sm" />
                <span className="font-bold text-gray-800">
                  {productDetails.ratingsAverage}
                </span>
              </div>
              <span className="text-gray-500 text-xs sm:text-sm">
                ({productDetails.ratingsQuantity || 50}+ {t("customerRatings")})
              </span>
              {productDetails.brand?.name && (
                <span className="text-gray-500 text-xs sm:text-sm rtl:mr-auto ltr:ml-auto">
                  {t("brandLabel")}: <strong className="text-gray-800">{productDetails.brand.name}</strong>
                </span>
              )}
            </div>

            {/* Price Row */}
            <div className="my-5">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                  {productDetails.price}
                </span>
                <span className="text-lg font-bold text-green-700">{t("egp")}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">{t("vatIncluded")}</p>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
                {t("aboutItem")}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                {productDetails.description}
              </p>
            </div>
          </div>

          {/* Add to Cart Actions */}
          <div className="pt-6 border-t border-gray-100 space-y-4">
            <button
              onClick={handleAddToCart}
              disabled={addingToCart}
              className="w-full py-4 px-6 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-bold text-base flex items-center justify-center gap-3 transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {addingToCart ? (
                <>
                  <BiLoaderCircle className="animate-spin text-2xl" />
                  <span>{t("addingToCart")}</span>
                </>
              ) : (
                <>
                  <FaShoppingBag className="text-lg" />
                  <span>{t("addCartAction")}</span>
                </>
              )}
            </button>

            {/* Store Guarantees / Perks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-xs text-gray-600">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100">
                <FaTruck className="text-green-600 text-base shrink-0" />
                <span>{t("fastDelivery")}</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100">
                <FaUndo className="text-blue-600 text-base shrink-0 rtl:rotate-180" />
                <span>{t("freeReturns")}</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100">
                <FaShieldAlt className="text-amber-600 text-base shrink-0" />
                <span>{t("genuineQuality")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {t("similarProducts")} {productDetails.category?.name}
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm mt-0.5">
                {t("similarProductsSub")}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {relatedProducts.map((prod) => (
              <RecentProducts key={prod._id || prod.id} product={prod} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
