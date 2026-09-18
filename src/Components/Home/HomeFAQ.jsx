import React, { useState } from "react";
import { useTranslation } from "../Context/LanguageContext";
import { FaChevronDown, FaCircleQuestion } from "react-icons/fa6";

export default function HomeFAQ() {
  const { t } = useTranslation();
  const [openIdx, setOpenIdx] = useState(0); // Open first question by default

  const faqs = [
    { qKey: "faqQ1", aKey: "faqA1" },
    { qKey: "faqQ2", aKey: "faqA2" },
    { qKey: "faqQ3", aKey: "faqA3" },
    { qKey: "faqQ4", aKey: "faqA4" },
  ];

  const toggleAccordion = (index) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  return (
    <div className="my-16 max-w-4xl mx-auto">
      {/* Section Heading */}
      <div className="text-center mb-10">
        <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
          FAQ
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2">
          {t("faqTitle")}
        </h2>
        <p className="text-gray-500 text-xs sm:text-sm mt-1.5 leading-relaxed">
          {t("faqSub")}
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-3.5">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? "bg-white border-green-300 shadow-md ring-1 ring-green-100"
                  : "bg-white/80 border-gray-200 hover:border-gray-300 hover:bg-white"
              }`}
            >
              <button
                onClick={() => toggleAccordion(idx)}
                className="w-full p-5 sm:p-6 text-left rtl:text-right flex items-center justify-between gap-4 font-bold text-gray-900 text-sm sm:text-base cursor-pointer select-none"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm shrink-0 transition-colors ${
                      isOpen
                        ? "bg-green-600 text-white shadow-xs"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <FaCircleQuestion />
                  </div>
                  <span>{t(faq.qKey)}</span>
                </div>
                <FaChevronDown
                  className={`text-xs text-gray-400 transition-transform duration-300 shrink-0 ${
                    isOpen ? "rotate-180 text-green-600" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-50 animate-fadeIn">
                  <p className="ltr:pl-11 rtl:pr-11">{t(faq.aKey)}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
