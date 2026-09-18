import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";
import { useTranslation } from "../Context/LanguageContext";

export default function CategoriesSlider() {
  const [categories, setCategories] = useState([]);
  const { t } = useTranslation();

  async function getRecentcategories() {
    try {
      let { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/categories"
      );
      setCategories(data.data);
    } catch (err) {
      console.error("Error fetching category slider:", err);
    }
  }

  useEffect(() => {
    getRecentcategories();
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 1500,
    slidesToShow: 6,
    slidesToScroll: 2,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 440,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="my-10">
      <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            {t("topCategories")}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            {t("topCategoriesSub")}
          </p>
        </div>
        <Link
          to="/categories"
          className="text-xs sm:text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1 group"
        >
          <span>{t("viewAll")}</span>
          <FaChevronRight className="text-[10px] rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
        </Link>
      </div>

      <Slider {...settings} className="category-slider -mx-2">
        {categories?.map((category) => (
          <div key={category._id} className="px-2 py-2">
            <Link
              to={`/categoriesitems/${category._id}`}
              className="group block bg-white rounded-2xl p-2 sm:p-3 border border-gray-100 shadow-sm hover:shadow-lg hover:border-green-200 transition-all duration-300 text-center"
            >
              <div className="w-full h-32 sm:h-40 rounded-xl overflow-hidden bg-gray-50 mb-2.5">
                <img
                  src={category.image}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={category.name}
                  loading="lazy"
                />
              </div>
              <h3 className="text-xs sm:text-sm font-semibold text-gray-800 group-hover:text-green-600 transition-colors line-clamp-1">
                {category.name}
              </h3>
            </Link>
          </div>
        ))}
      </Slider>
    </div>
  );
}

