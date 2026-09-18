import React, { useState, useEffect } from "react";
import axios from "axios";
import Spinner from "../Spinner/Spinner";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { useTranslation } from "../Context/LanguageContext";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t, isRtl } = useTranslation();

  async function getCategories() {
    try {
      let { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/categories"
      );
      setCategories(data.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="container mx-auto my-8 px-4 min-h-[70vh]">
      {/* Header */}
      <div className="mb-8 border-b border-gray-100 pb-4 text-center sm:text-start">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
          {t("shopByCategory")}
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {t("shopByCategorySub")}
        </p>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {categories.map((category) => (
            <Link
              to={`/categoriesitems/${category._id}`}
              key={category._id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:border-green-200 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="w-full h-52 overflow-hidden bg-gray-50 relative">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-4 flex items-center justify-between mt-auto">
                <p className="font-semibold text-gray-800 group-hover:text-green-600 transition-colors text-sm sm:text-base line-clamp-1">
                  {category.name}
                </p>
                <FaArrowRight className="text-xs text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 transition-all shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;

