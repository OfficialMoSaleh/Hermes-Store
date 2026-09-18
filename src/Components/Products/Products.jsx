import React, { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "../Spinner/Spinner";
import RecentProducts from "../RecentProducts/RecentProducts";
import { FaSearch, FaFilter, FaSortAmountDown } from "react-icons/fa";
import { useTranslation } from "../Context/LanguageContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;
  const { t, isRtl } = useTranslation();

  async function loadData() {
    try {
      const [prodsRes, catsRes] = await Promise.all([
        axios.get("https://ecommerce.routemisr.com/api/v1/products"),
        axios.get("https://ecommerce.routemisr.com/api/v1/categories"),
      ]);
      setProducts(prodsRes?.data?.data || []);
      setCategories(catsRes?.data?.data || []);
    } catch (err) {
      console.error("Error loading products or categories:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // Filter products based on search and category
  let filtered = products.filter((product) => {
    const matchesSearch = product.title
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase().trim());
    const matchesCategory =
      selectedCategory === "" ||
      product.category?.name === selectedCategory ||
      product.category?._id === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Sort products
  if (sortBy === "price-asc") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filtered = [...filtered].sort(
      (a, b) => (b.ratingsAverage || 0) - (a.ratingsAverage || 0)
    );
  }

  // Calculate pagination
  const totalProducts = filtered.length;
  const totalPages = Math.ceil(totalProducts / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = filtered.slice(startIndex, startIndex + productsPerPage);

  const goToPage = (page) => {
    const newPage = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="container mx-auto my-8 px-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-emerald-900 rounded-3xl p-6 sm:p-10 text-white mb-8 shadow-sm">
        <h1 className="text-2xl sm:text-4xl font-bold mb-2">{t("catalogTitle")}</h1>
        <p className="text-gray-200 text-sm max-w-xl">
          {t("catalogSub")}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        {/* Search Input */}
        <div className="w-full md:w-80 lg:w-96 relative">
          <FaSearch className="absolute rtl:right-3.5 ltr:left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full rtl:pr-10 rtl:pl-4 ltr:pl-10 ltr:pr-4 py-2.5 border border-gray-300 rounded-xl outline-none text-sm focus:border-green-600 focus:ring-2 focus:ring-green-100 transition-all bg-gray-50/50"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Dynamic Categories Dropdown */}
          <div className="flex items-center gap-2 flex-1 sm:flex-initial">
            <FaFilter className="text-gray-400 text-xs shrink-0" />
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="w-full sm:w-auto px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:border-green-600 bg-white font-medium text-gray-700"
            >
              <option value="">{t("allCategories")} ({categories.length})</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 flex-1 sm:flex-initial">
            <FaSortAmountDown className="text-gray-400 text-xs shrink-0" />
            <select
              value={sortBy}
              onChange={handleSortChange}
              className="w-full sm:w-auto px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:border-green-600 bg-white font-medium text-gray-700"
            >
              <option value="default">{t("sortDefault")}</option>
              <option value="price-asc">{t("sortPriceAsc")}</option>
              <option value="price-desc">{t("sortPriceDesc")}</option>
              <option value="rating">{t("sortRatingDesc")}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Results */}
      {loading ? (
        <div className="min-h-[50vh] flex items-center justify-center">
          <Spinner />
        </div>
      ) : currentProducts.length === 0 ? (
        <div className="min-h-[40vh] flex flex-col items-center justify-center text-center p-8 bg-white rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{t("noProductsFound")}</h3>
          <p className="text-gray-500 text-sm max-w-sm mb-4">
            {t("noProductsSub")}
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("");
              setSortBy("default");
              setCurrentPage(1);
            }}
            className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
          >
            {t("clearFilters")}
          </button>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-4 text-xs sm:text-sm text-gray-500">
            <span>
              {isRtl ? (
                <>
                  عرض <strong>{startIndex + 1}</strong>–
                  <strong>{Math.min(startIndex + productsPerPage, totalProducts)}</strong> من أصل{" "}
                  <strong>{totalProducts}</strong> منتج
                </>
              ) : (
                <>
                  Showing <strong>{startIndex + 1}</strong>–
                  <strong>{Math.min(startIndex + productsPerPage, totalProducts)}</strong> of{" "}
                  <strong>{totalProducts}</strong> products
                </>
              )}
            </span>
            {selectedCategory && (
              <span className="bg-green-50 text-green-700 font-semibold px-2.5 py-1 rounded-md border border-green-200">
                {t("filteredBy")} {selectedCategory}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 my-6">
            {currentProducts.map((product) => (
              <RecentProducts key={product._id || product.id} product={product} />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-12 mb-6 flex-wrap">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition-colors flex items-center gap-1.5"
              >
                <span className="rtl:rotate-180">&larr;</span> {t("previous")}
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all ${
                      currentPage === page
                        ? "bg-green-600 text-white shadow-md scale-105"
                        : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition-colors flex items-center gap-1.5"
              >
                {t("next")} <span className="rtl:rotate-180">&rarr;</span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
