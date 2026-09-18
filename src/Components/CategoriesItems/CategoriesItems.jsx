import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Spinner from "../Spinner/Spinner";
import axios from "axios";
import RecentProducts from "../RecentProducts/RecentProducts";
import { FaChevronRight } from "react-icons/fa";
import { useTranslation } from "../Context/LanguageContext";

export default function CategoriesItems() {
  const { id } = useParams();
  const [category, setCategory] = useState(null);
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  async function getCategoriesItems() {
    try {
      setLoading(true);
      const [catRes, prodRes] = await Promise.all([
        axios.get(`https://ecommerce.routemisr.com/api/v1/categories/${id}`),
        axios.get(`https://ecommerce.routemisr.com/api/v1/products?category=${id}`),
      ]);
      setCategory(catRes.data.data);
      setCategoryProducts(prodRes.data.data || []);
    } catch (err) {
      console.error("Error fetching category products:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getCategoriesItems();
  }, [id]);

  return (
    <div className="container mx-auto my-8 px-4 min-h-[70vh]">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-green-600 transition-colors">
          {t("navHome")}
        </Link>
        <FaChevronRight className="text-[10px] rtl:rotate-180" />
        <Link to="/categories" className="hover:text-green-600 transition-colors">
          {t("navCategories")}
        </Link>
        {category?.name && (
          <>
            <FaChevronRight className="text-[10px] rtl:rotate-180" />
            <span className="text-gray-900 font-semibold">{category.name}</span>
          </>
        )}
      </nav>

      {/* Category Hero Banner */}
      {category && (
        <div className="bg-gradient-to-r from-gray-900 to-blue-950 text-white rounded-2xl p-6 sm:p-8 mb-8 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden relative">
          <div className="z-10 text-center sm:text-start">
            <span className="text-xs font-semibold uppercase tracking-widest text-green-400 mb-1 inline-block">
              {t("categoryCollection")}
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-2">
              {category.name}
            </h1>
            <p className="text-gray-300 text-sm max-w-md">
              {t("categoryCollectionSub", { name: category.name })}
            </p>
          </div>
          {category.image && (
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-2 border-white/20 shadow-lg shrink-0">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      )}

      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          {t("navProducts")} {categoryProducts.length > 0 && `(${categoryProducts.length})`}
        </h2>
        <Link
          to="/categories"
          className="text-xs sm:text-sm font-semibold text-green-600 hover:text-green-700 hover:underline flex items-center gap-1"
        >
          <span>{t("allCategories")}</span>
          <span className="rtl:rotate-180">&rarr;</span>
        </Link>
      </div>

      {loading ? (
        <Spinner />
      ) : categoryProducts?.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
          {categoryProducts.map((product) => (
            <RecentProducts
              key={product._id || product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm max-w-md mx-auto my-8">
          <p className="text-lg font-bold text-gray-800 mb-2">
            {t("noProductsFound")}
          </p>
          <p className="text-sm text-gray-500 mb-6">
            {t("noProductsSub")}
          </p>
          <Link
            to="/products"
            className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold text-sm transition-colors"
          >
            {t("browseCatalog")}
          </Link>
        </div>
      )}
    </div>
  );
}

