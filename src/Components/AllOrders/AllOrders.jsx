import React, { useContext, useEffect, useState } from "react";
import style from "./AllOrders.module.css";
import { CartContext } from "../Context/CartContext";
import { Link } from "react-router-dom";
import { BiLoaderCircle } from "react-icons/bi";
import { FaBoxOpen, FaCheckCircle, FaClock, FaCreditCard, FaMoneyBillWave, FaShippingFast } from "react-icons/fa";
import delvery from "../../assets/images/delev.jpg";
import { useTranslation } from "../Context/LanguageContext";

function getUserIdFromToken() {
  try {
    const token = localStorage.getItem("userToken");
    if (!token) return null;
    const base64Url = token.split(".")[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    const decoded = JSON.parse(jsonPayload);
    return decoded?.id || decoded?._id || decoded?.userId || null;
  } catch (e) {
    console.error("Failed to decode token", e);
    return null;
  }
}

export default function AllOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // 'all' | 'paid' | 'unpaid'
  const { t, isRtl } = useTranslation();

  const { getUserOrders, clearCartState } = useContext(CartContext);

  async function fetchOrders() {
    const userId = getUserIdFromToken();
    if (userId && getUserOrders) {
      try {
        const data = await getUserOrders(userId);
        if (Array.isArray(data)) {
          setOrders(data);
        } else if (data?.data && Array.isArray(data.data)) {
          setOrders(data.data);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    if (clearCartState) {
      clearCartState();
    }
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter((order) => {
    if (filter === "paid") return order.isPaid === true;
    if (filter === "unpaid") return order.isPaid === false;
    return true;
  });

  const paidCount = orders.filter((o) => o.isPaid).length;
  const unpaidCount = orders.filter((o) => !o.isPaid).length;

  return (
    <div className="container mx-auto my-10 px-4 min-h-[70vh]">
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          {t("ordersTitle")}
        </h1>
        <p className="text-sm text-gray-500">
          {t("ordersSub")}
        </p>

        {/* Filter Tabs */}
        {orders.length > 0 && (
          <div className="flex justify-center items-center gap-2 mt-6 flex-wrap">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                filter === "all"
                  ? "bg-gray-900 text-white shadow-sm"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {t("allOrdersTab")} ({orders.length})
            </button>
            <button
              onClick={() => setFilter("paid")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                filter === "paid"
                  ? "bg-green-600 text-white shadow-sm"
                  : "bg-green-50 text-green-700 hover:bg-green-100 border border-green-200"
              }`}
            >
              {t("paidOrdersTab")} ({paidCount})
            </button>
            <button
              onClick={() => setFilter("unpaid")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                filter === "unpaid"
                  ? "bg-amber-600 text-white shadow-sm"
                  : "bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200"
              }`}
            >
              {t("pendingOrdersTab")} ({unpaidCount})
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <BiLoaderCircle className="animate-spin text-5xl text-blue-500" />
        </div>
      ) : filteredOrders.length > 0 ? (
        <div className="space-y-6 max-w-4xl mx-auto">
          {filteredOrders.map((order) => {
            const orderDate = order?.createdAt
              ? new Date(order.createdAt).toLocaleDateString(isRtl ? "ar-EG" : "en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : t("recent");

            return (
              <div
                key={order._id || order.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300"
              >
                {/* Order Header */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {t("orderNum")}
                      </span>
                      <span className="text-sm font-bold text-gray-800" dir="ltr">
                        #{order.id || order._id?.slice(-8)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{orderDate}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {/* Payment Method Badge */}
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                        order.paymentMethodType === "card"
                          ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      }`}
                    >
                      {order.paymentMethodType === "card" ? (
                        <>
                          <FaCreditCard className="text-xs" /> {t("onlineCard")}
                        </>
                      ) : (
                        <>
                          <FaMoneyBillWave className="text-xs" /> {t("cashOnDelivery")}
                        </>
                      )}
                    </span>

                    {/* Paid Status */}
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                        order.isPaid
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {order.isPaid ? (
                        <>
                          <FaCheckCircle className="text-xs" /> {t("orderPaidBadge")}
                        </>
                      ) : (
                        <>
                          <FaClock className="text-xs" /> {t("orderPendingBadge")}
                        </>
                      )}
                    </span>

                    {/* Delivery Status */}
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                        order.isDelivered
                          ? "bg-blue-100 text-blue-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      <FaShippingFast className="text-xs" />
                      {order.isDelivered ? t("delivered") : t("inTransit")}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-6 divide-y divide-gray-100">
                  {order?.cartItems?.map((item) => {
                    const product = item?.product;
                    return (
                      <div
                        key={item._id || product?._id || product?.id}
                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={product?.imageCover}
                            alt={product?.title}
                            className="w-16 h-16 object-contain rounded-lg border border-gray-100 bg-gray-50 p-1 shrink-0"
                          />
                          <div>
                            <Link
                              to={`/productdetails/${product?._id || product?.id}`}
                              className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors line-clamp-1"
                            >
                              {product?.title}
                            </Link>
                            <p className="text-xs text-gray-500 mt-1">
                              {t("qty")}{" "}
                              <span className="font-semibold text-gray-700">{item?.count}</span> &times;{" "}
                              {item?.price} {t("egp")}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm font-bold text-gray-900 shrink-0">
                          {item?.count * item?.price} {t("egp")}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Order Footer */}
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex flex-wrap items-center justify-between text-sm">
                  <div className="text-xs text-gray-600">
                    <span className="font-medium">{t("deliverTo")} </span>
                    {order?.shippingAddress?.city || t("customer")} -{" "}
                    {order?.shippingAddress?.details || t("defaultAddress")} (
                    {order?.shippingAddress?.phone || t("noPhone")})
                  </div>
                  <div className="text-sm font-bold text-gray-900 mt-1 sm:mt-0">
                    {t("totalPrice")}{" "}
                    <span className="text-green-700 text-base">{order.totalOrderPrice} {t("egp")}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center my-8">
          <img
            src={delvery}
            className="w-full max-w-sm h-64 object-contain mb-4 rounded-xl"
            alt="delivery illustration"
          />
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            {t("noOrdersTitle")}
          </h2>
          <p className="text-gray-500 text-sm max-w-md mb-6">
            {t("noOrdersSub")}
          </p>
          <Link
            to="/products"
            className="px-6 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition-colors duration-200 text-sm shadow-sm"
          >
            {t("startShopping")}
          </Link>
        </div>
      )}
    </div>
  );
}
