import React from "react";
import style from "./mainSlider.module.css";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import { useTranslation } from "../Context/LanguageContext";
import { FaArrowRight, FaBagShopping, FaFire, FaTruckFast } from "react-icons/fa6";
import slide1 from "../../assets/images/slider-image-1.jpeg";
import slide2 from "../../assets/images/slider-image-2.jpeg";
import slide3 from "../../assets/images/slider-image-3.jpeg";

export default function MainSlider() {
  const { t, isRtl } = useTranslation();

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4500,
    pauseOnHover: true,
  };

  const slides = [
    {
      img: slide1,
      badge: "heroSlide1Badge",
      title: "heroSlide1Title",
      sub: "heroSlide1Sub",
      badgeColor: "bg-emerald-600 text-white",
      btnLink: "/products",
    },
    {
      img: slide2,
      badge: "heroSlide2Badge",
      title: "heroSlide2Title",
      sub: "heroSlide2Sub",
      badgeColor: "bg-red-600 text-white",
      btnLink: "/products",
    },
    {
      img: slide3,
      badge: "heroSlide3Badge",
      title: "heroSlide3Title",
      sub: "heroSlide3Sub",
      badgeColor: "bg-blue-600 text-white",
      btnLink: "/categories",
    },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-4 my-4">
      {/* Left / Main Carousel */}
      <div className="main-hero-slider lg:w-3/4 rounded-3xl overflow-hidden shadow-sm border border-gray-100 relative">
        <Slider {...settings}>
          {slides.map((slide, idx) => (
            <div key={idx} className="relative h-[410px] sm:h-[460px] lg:h-[480px] w-full outline-none">
              <img
                src={slide.img}
                className="w-full h-full object-cover brightness-65"
                alt="Hermes hero showcase"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-12 pb-12 sm:pb-16 text-white max-w-2xl">
                <span
                  className={`inline-flex items-center gap-1.5 self-start px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-normal mb-3 sm:mb-4 shadow-sm ${slide.badgeColor}`}
                >
                  {t(slide.badge)}
                </span>
                <h2 className="text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-white leading-[1.35] sm:leading-[1.3] mb-3 sm:mb-4 tracking-normal">
                  {t(slide.title)}
                </h2>
                <p className="text-gray-100/90 text-xs sm:text-sm lg:text-base leading-relaxed mb-6 sm:mb-8 line-clamp-2 max-w-xl font-normal tracking-normal">
                  {t(slide.sub)}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                  <Link
                    to={slide.btnLink}
                    className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-green-600 hover:bg-green-700 active:scale-95 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-all duration-200 shadow-md shadow-green-900/30"
                  >
                    <FaBagShopping className="text-sm" />
                    <span>{t("shopNow")}</span>
                  </Link>
                  <Link
                    to="/categories"
                    className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-white/20 hover:bg-white hover:text-gray-900 active:scale-95 text-white font-bold text-xs sm:text-sm backdrop-blur-xs transition-all duration-200 border border-white/30"
                  >
                    <span>{t("exploreCollection")}</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Right / Side Cards */}
      <div className="lg:w-1/4 flex flex-col sm:flex-row lg:flex-col gap-4">
        {/* Side Promo 1 */}
        <div className="relative flex-1 h-[195px] sm:h-[222px] lg:h-[232px] rounded-3xl overflow-hidden shadow-sm border border-gray-100 group">
          <img
            src={slide2}
            className="w-full h-full object-cover brightness-70 group-hover:scale-105 transition-transform duration-500"
            alt="Side promo 1"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
          <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end text-white">
            <span className="text-[11px] font-bold tracking-normal text-amber-300 bg-amber-500/25 self-start px-2.5 py-1 rounded-lg border border-amber-400/30 mb-2">
              {t("sidePromo1Sub")}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white mb-2.5 leading-snug tracking-normal">
              {t("sidePromo1Title")}
            </h3>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-green-400 hover:text-green-300 transition-colors"
            >
              <span>{t("shopNow")}</span>
              <FaArrowRight className="text-xs rtl:rotate-180" />
            </Link>
          </div>
        </div>

        {/* Side Promo 2 */}
        <div className="relative flex-1 h-[195px] sm:h-[222px] lg:h-[232px] rounded-3xl overflow-hidden shadow-sm border border-gray-100 group">
          <img
            src={slide3}
            className="w-full h-full object-cover brightness-70 group-hover:scale-105 transition-transform duration-500"
            alt="Side promo 2"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
          <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end text-white">
            <span className="text-[11px] font-bold tracking-normal text-blue-300 bg-blue-500/25 self-start px-2.5 py-1 rounded-lg border border-blue-400/30 mb-2">
              {t("sidePromo2Sub")}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white mb-2.5 leading-snug tracking-normal">
              {t("sidePromo2Title")}
            </h3>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors"
            >
              <span>{t("shopNow")}</span>
              <FaArrowRight className="text-xs rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

