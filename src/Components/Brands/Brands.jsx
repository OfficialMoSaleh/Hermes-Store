import React, { useState, useEffect } from "react";
import axios from "axios";
import Spinner from "../Spinner/Spinner";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { useTranslation } from "../Context/LanguageContext";

const Brands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  async function getBrands() {
    try {
      let { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/brands"
      );
      setBrands(data.data);
    } catch (err) {
      console.error("Error fetching brands:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getBrands();
  }, []);

  return (
    <div className="container mx-auto my-8 px-4 min-h-[70vh]">
      {/* Header */}
      <div className="mb-8 border-b border-gray-100 pb-4 text-center sm:text-start">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
          {t("featuredBrands")}
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {t("featuredBrandsSub")}
        </p>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {brands?.map((brand) => (
            <Link
              key={brand._id}
              to={`/brandsItem/${brand._id}`}
              className="group bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-xl hover:border-green-300 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center justify-between"
            >
              <div className="w-full h-28 flex items-center justify-center p-2 mb-3 bg-gray-50/50 rounded-xl group-hover:bg-gray-50 transition-colors">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="w-full flex items-center justify-between pt-2 border-t border-gray-50">
                <p className="text-xs sm:text-sm font-semibold text-gray-800 group-hover:text-green-600 transition-colors line-clamp-1">
                  {brand.name}
                </p>
                <FaArrowRight className="text-[10px] text-gray-400 group-hover:text-green-600 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5 transition-all shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Brands;

