import React from "react";
import { useTranslation } from "../Context/LanguageContext";
import { FaTruckFast, FaShieldHalved, FaRotateLeft, FaCreditCard } from "react-icons/fa6";

export default function HomeFeaturesBar() {
  const { t } = useTranslation();

  const features = [
    {
      icon: FaTruckFast,
      titleKey: "featFastDeliveryTitle",
      descKey: "featFastDeliveryDesc",
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50/70",
      borderColor: "border-emerald-100",
    },
    {
      icon: FaShieldHalved,
      titleKey: "featGenuineTitle",
      descKey: "featGenuineDesc",
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50/70",
      borderColor: "border-blue-100",
    },
    {
      icon: FaRotateLeft,
      titleKey: "featFreeReturnsTitle",
      descKey: "featFreeReturnsDesc",
      iconColor: "text-amber-600",
      bgColor: "bg-amber-50/70",
      borderColor: "border-amber-100",
    },
    {
      icon: FaCreditCard,
      titleKey: "featPaymentTitle",
      descKey: "featPaymentDesc",
      iconColor: "text-purple-600",
      bgColor: "bg-purple-50/70",
      borderColor: "border-purple-100",
    },
  ];

  return (
    <div className="my-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`p-4 sm:p-5 rounded-2xl bg-white border ${item.borderColor} shadow-xs hover:shadow-md transition-all duration-300 flex items-center gap-4 group`}
            >
              <div
                className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl ${item.bgColor} ${item.iconColor} flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-inner`}
              >
                <Icon />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 text-sm sm:text-base group-hover:text-green-700 transition-colors">
                  {t(item.titleKey)}
                </h4>
                <p className="text-gray-500 text-xs mt-1 leading-relaxed">
                  {t(item.descKey)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
