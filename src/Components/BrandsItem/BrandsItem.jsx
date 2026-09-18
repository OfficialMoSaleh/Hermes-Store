import React, { useState, useEffect } from "react";
import axios from "axios";
import Spinner from "../Spinner/Spinner";
import { Link, useParams } from "react-router-dom";
import RecentProducts from "../RecentProducts/RecentProducts";
import { FaChevronRight } from "react-icons/fa";
import { useTranslation } from "../Context/LanguageContext";

export default function BrandsItem() {
  const { id } = useParams();
  const [brand, setBrand] = useState(null);
  const [brandProducts, setBrandProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  async function getBrand() {
    try {
      setLoading(true);
      const [brandRes, prodRes] = await Promise.all([
        axios.get(`https://ecommerce.routemisr.com/api/v1/brands/${id}`),
        axios.get(`https://ecommerce.routemisr.com/api/v1/products?brand=${id}`),
      ]);
      setBrand(brandRes.data.data);
      setBrandProducts(prodRes.data.data || []);
    } catch (err) {
      console.error("Error fetching brand details:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getBrand();
  }, [id]);

  return (
    <div className="container mx-auto my-8 px-4 min-h-[70vh]">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-green-600 transition-colors">
          {t("navHome")}
        </Link>
        <FaChevronRight className="text-[10px] rtl:rotate-180" />
        <Link to="/brands" className="hover:text-green-600 transition-colors">
          {t("navBrands")}
        </Link>
        {brand?.name && (
          <>
            <FaChevronRight className="text-[10px] rtl:rotate-180" />
            <span className="text-gray-900 font-semibold">{brand.name}</span>
          </>
        )}
      </nav>

      {/* Brand Hero Banner */}
      {brand && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 mb-8 border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border border-gray-100 bg-gray-50 p-3 flex items-center justify-center shrink-0">
              <img
                src={brand.image}
                alt={brand.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-green-600">
                {t("officialStore")}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
                {brand.name}
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {t("officialStoreSub", { name: brand.name })}
              </p>
            </div>
          </div>
          <div className="text-center sm:text-right shrink-0">
            <span className="inline-block px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-xl text-xs sm:text-sm font-bold">
              {t("availableProducts", { count: brandProducts.length })}
            </span>
          </div>
        </div>
      )}

      {/* Products Section Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          {t("navProducts")} - {brand?.name || t("brandLabel")}
        </h2>
        <Link
          to="/brands"
          className="text-xs sm:text-sm font-semibold text-green-600 hover:text-green-700 hover:underline flex items-center gap-1"
        >
          <span>{t("navBrands")}</span>
          <span className="rtl:rotate-180">&rarr;</span>
        </Link>
      </div>

      {loading ? (
        <Spinner />
      ) : brandProducts?.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
          {brandProducts.map((product) => (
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
            to="/brands"
            className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold text-sm transition-colors"
          >
            {t("browseCatalog")}
          </Link>
        </div>
      )}
    </div>
  );
}