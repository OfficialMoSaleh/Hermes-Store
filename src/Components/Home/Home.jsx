import React, { useEffect, useState } from "react";
import style from "./Home.module.css";
import axios from "axios";
import RecentProducts from "../RecentProducts/RecentProducts";
import Spinner from "../Spinner/Spinner";
import CategoriesSlider from "../categoriesSlider/categoriesSlider";
import MainSlider from "../mainSlider/mainSlider";
import BrandSlider from "../BrandsSlider/BrandsSlider";
import HomeFeaturesBar from "./HomeFeaturesBar";
import FlashDeals from "./FlashDeals";
import PromoBanners from "./PromoBanners";
import CustomerReviews from "./CustomerReviews";
import HomeFAQ from "./HomeFAQ";
import VIPClubBanner from "./VIPClubBanner";
import { useTranslation } from "../Context/LanguageContext";
import { FaFire, FaStar, FaBolt, FaArrowDown } from "react-icons/fa6";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState(15);
  const [activeTab, setActiveTab] = useState("trending"); // 'trending' | 'topRated' | 'newArrivals'
  const { t, isRtl } = useTranslation();

  async function getRecentProducts() {
    try {
      let { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/products"
      );
      setProducts(data.data || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching products:", err);
      setLoading(false);
    }
  }

  useEffect(() => {
    getRecentProducts();
  }, []);

  const handleShowMore = () => {
    setVisibleProducts((prevVisible) => prevVisible + 10);
  };

  // Sort products dynamically based on selected tab
  const getTabbedProducts = () => {
    if (!products || !products.length) return [];
    let list = [...products];
    if (activeTab === "topRated") {
      list.sort((a, b) => (b.ratingsAverage || 0) - (a.ratingsAverage || 0));
    } else if (activeTab === "newArrivals") {
      list.reverse();
    } else {
      // 'trending' (default) - sorted by highest ratings count / price
      list.sort((a, b) => (b.ratingsQuantity || b.price || 0) - (a.ratingsQuantity || a.price || 0));
    }
    return list;
  };

  const displayedProducts = getTabbedProducts().slice(0, visibleProducts);

  return (
    <div className="container mx-auto my-6 px-4 min-h-[85vh]">
      {/* 1. Hero Showcase Carousel & Side Cards */}
      <MainSlider />

      {/* 2. Store Value Propositions & Guarantees */}
      <HomeFeaturesBar />

      {/* 3. Limited-Time Flash Deals with Live Countdown */}
      {products.length > 0 && <FlashDeals products={products} />}

      {/* 4. Top Departments Slider */}
      <CategoriesSlider />

      {/* 5. Luxury Double Promo Banners */}
      <PromoBanners />

      {/* 6. Curated Collections with Interactive Tabs */}
      <div className="my-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-gray-100 mb-6">
          <div>
            <span className="text-xs font-bold text-green-700 uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full border border-green-200">
              Curated Catalog
            </span>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-900 mt-2">
              {t("featuredProducts")}
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-1">
              {t("featuredProductsSub")}
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-2xl self-start md:self-auto overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab("trending")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                activeTab === "trending"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
              }`}
            >
              {t("tabTrending")}
            </button>
            <button
              onClick={() => setActiveTab("topRated")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                activeTab === "topRated"
                  ? "bg-white text-amber-700 shadow-sm"
                  : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
              }`}
            >
              {t("tabTopRated")}
            </button>
            <button
              onClick={() => setActiveTab("newArrivals")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                activeTab === "newArrivals"
                  ? "bg-white text-blue-700 shadow-sm"
                  : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
              }`}
            >
              {t("tabNewArrivals")}
            </button>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 my-6">
            {displayedProducts.map((product) => (
              <RecentProducts
                key={product._id || product.id}
                product={product}
              />
            ))}
          </div>
        )}

        {/* Load More Products Button */}
        {visibleProducts < products.length && (
          <div className="flex flex-col items-center justify-center my-10 gap-2">
            <button
              onClick={handleShowMore}
              className="px-8 py-3.5 bg-green-600 hover:bg-green-700 active:scale-95 text-white font-bold rounded-2xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2 text-sm sm:text-base cursor-pointer"
            >
              <span>{t("discoverMore")}</span>
              <FaArrowDown className="text-xs animate-bounce" />
            </button>
            <span className="text-xs font-medium text-gray-400">
              {t("showingOf", {
                count: Math.min(visibleProducts, products.length),
                total: products.length,
              })}
            </span>
          </div>
        )}
      </div>

      {/* 7. Official Brand Partners */}
      <BrandSlider />

      {/* 8. VIP Club Promo Banner */}
      <VIPClubBanner />

      {/* 9. Customer Testimonials & Social Proof */}
      <CustomerReviews />

      {/* 10. Interactive Frequently Asked Questions */}
      <HomeFAQ />
    </div>
  );
}

