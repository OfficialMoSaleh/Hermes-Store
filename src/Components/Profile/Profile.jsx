import React, { useContext, useEffect, useState } from "react";
import { userContext } from "../Context/UserContext";
import { CartContext } from "../Context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { BiLoaderCircle } from "react-icons/bi";
import { useTranslation } from "../Context/LanguageContext";
import {
  FaUser,
  FaEnvelope,
  FaShoppingBag,
  FaHeart,
  FaCreditCard,
  FaMoneyBillWave,
  FaCheckCircle,
  FaClock,
  FaShippingFast,
  FaSignOutAlt,
  FaBoxOpen,
} from "react-icons/fa";
import delvery from "../../assets/images/delev.jpg";
import swal from "sweetalert";
import toast from "react-hot-toast";

function decodeToken(token) {
  try {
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
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Token decode error:", e);
    return null;
  }
}

export default function Profile() {
  const { userData, setUserData } = useContext(userContext);
  const { getUserOrders, wishlistCount, numOfCartItems, clearCartState } =
    useContext(CartContext);
  const { t, isRtl } = useTranslation();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'paid' | 'unpaid'

  const token = localStorage.getItem("userToken");
  const decoded = decodeToken(token);

  const userName =
    localStorage.getItem("userName") || decoded?.name || (isRtl ? "العميل المميز" : "Valued Customer");
  const userEmail =
    localStorage.getItem("userEmail") || (orders[0]?.user?.email) || (isRtl ? "حساب العميل" : "Customer Account");
  const userId = decoded?.id || decoded?._id || decoded?.userId;
  const userRole = decoded?.role || (isRtl ? "عميل المتجر" : "Customer");

  useEffect(() => {
    async function loadOrders() {
      if (userId && getUserOrders) {
        try {
          const data = await getUserOrders(userId);
          if (Array.isArray(data)) {
            setOrders(data);
          } else if (data?.data && Array.isArray(data.data)) {
            setOrders(data.data);
          }
        } catch (error) {
          console.error("Error loading user orders:", error);
        }
      }
      setLoadingOrders(false);
    }

    loadOrders();
  }, [userId, getUserOrders]);

  function handleLogout() {
    swal({
      title: t("confirmLogoutTitle"),
      text: t("confirmLogoutText"),
      icon: "warning",
      buttons: [t("cancel"), t("signOut")],
      dangerMode: true,
    }).then((willLogout) => {
      if (willLogout) {
        localStorage.removeItem("userToken");
        localStorage.removeItem("userName");
        localStorage.removeItem("userEmail");
        if (setUserData) setUserData(null);
        if (clearCartState) clearCartState();
        toast.success(isRtl ? "تم تسجيل الخروج بنجاح" : "Logged out successfully");
        navigate("/login");
      }
    });
  }

  // Filter orders by payment status
  const filteredOrders = orders.filter((order) => {
    if (activeTab === "paid") return order.isPaid === true;
    if (activeTab === "unpaid") return order.isPaid === false;
    return true;
  });

  const paidOrdersCount = orders.filter((o) => o.isPaid).length;
  const unpaidOrdersCount = orders.filter((o) => !o.isPaid).length;
  const totalSpent = orders
    .filter((o) => o.isPaid)
    .reduce((sum, o) => sum + (o.totalOrderPrice || 0), 0);

  return (
    <div className="container mx-auto my-10 px-4 min-h-[80vh]">
      {/* User Info Header Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-blue-950 via-indigo-900 to-emerald-800 p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              {/* Avatar */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white text-blue-950 flex items-center justify-center text-3xl font-bold shadow-lg shrink-0 border-4 border-white/20">
                {userName?.charAt(0)?.toUpperCase() || <FaUser />}
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h1 className="text-2xl sm:text-3xl font-bold capitalize">
                    {userName}
                  </h1>
                  <span className="bg-green-500/20 border border-green-400/40 text-green-200 text-xs px-2.5 py-0.5 rounded-full font-medium">
                    {userRole}
                  </span>
                </div>

                <p className="flex items-center justify-center sm:justify-start gap-2 text-gray-200 text-sm mt-2">
                  <FaEnvelope className="text-xs" />
                  <span>{userEmail}</span>
                </p>

                {userId && (
                  <p className="text-xs text-gray-300 mt-1 opacity-75">
                    User ID: {userId}
                  </p>
                )}
              </div>
            </div>

            {/* Logout Action */}
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-white/10 hover:bg-red-600 hover:text-white text-white border border-white/20 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 self-center sm:self-start"
            >
              <FaSignOutAlt className="rtl:rotate-180" />
              <span>{t("signOut")}</span>
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-gray-100 bg-gray-50/50">
          <div className="p-5 text-center">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              {t("totalOrdersCount")}
            </p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {orders.length}
            </p>
          </div>

          <div className="p-5 text-center">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              {t("paidSpend")}
            </p>
            <p className="text-2xl font-bold text-green-600 mt-1">
              {totalSpent} <span className="text-xs font-normal">{t("egp")}</span>
            </p>
          </div>

          <Link
            to="/wishlist"
            className="p-5 text-center hover:bg-white transition-colors group cursor-pointer"
          >
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center justify-center gap-1">
              <FaHeart className="text-red-500 group-hover:scale-110 transition-transform" />
              {t("navWishlist")}
            </p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {wishlistCount}
            </p>
          </Link>

          <Link
            to="/cart"
            className="p-5 text-center hover:bg-white transition-colors group cursor-pointer"
          >
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center justify-center gap-1">
              <FaShoppingBag className="text-orange-600 group-hover:scale-110 transition-transform" />
              {t("navCart")}
            </p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {numOfCartItems}
            </p>
          </Link>
        </div>
      </div>

      {/* Orders Section */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              {t("navOrders")}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              {t("profileSub")}
            </p>
          </div>

          {/* Filter Tabs */}
          {orders.length > 0 && (
            <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === "all"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {t("allOrdersTab")} ({orders.length})
              </button>
              <button
                onClick={() => setActiveTab("paid")}
                className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === "paid"
                    ? "bg-green-600 text-white shadow-sm"
                    : "text-gray-600 hover:text-green-700"
                }`}
              >
                {t("paidOrdersTab")} ({paidOrdersCount})
              </button>
              <button
                onClick={() => setActiveTab("unpaid")}
                className={`px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === "unpaid"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-gray-600 hover:text-amber-700"
                }`}
              >
                {t("pendingOrdersTab")} ({unpaidOrdersCount})
              </button>
            </div>
          )}
        </div>

        {/* Orders Listing */}
        {loadingOrders ? (
          <div className="flex justify-center items-center h-60">
            <BiLoaderCircle className="animate-spin text-5xl text-blue-500" />
          </div>
        ) : filteredOrders.length > 0 ? (
          <div className="space-y-6">
            {filteredOrders.map((order) => {
              const orderDate = order?.createdAt
                ? new Date(order.createdAt).toLocaleDateString(isRtl ? "ar-EG" : "en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : (isRtl ? "مؤخراً" : "Recent");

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
                        <span className="text-sm font-bold text-gray-900" dir="ltr">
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
                            <FaCreditCard className="text-xs" /> {isRtl ? "بطاقة دفع إلكتروني" : "Online Card"}
                          </>
                        ) : (
                          <>
                            <FaMoneyBillWave className="text-xs" /> {isRtl ? "الدفع عند الاستلام" : "Cash On Delivery"}
                          </>
                        )}
                      </span>

                      {/* Payment Status Badge */}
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

                      {/* Delivery Status Badge */}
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
                                {isRtl ? "الكمية:" : "Qty:"}{" "}
                                <span className="font-semibold text-gray-700">
                                  {item?.count}
                                </span>{" "}
                                &times; {item?.price} {t("egp")}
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
                      {order?.shippingAddress?.city || (isRtl ? "العميل" : "Customer")} -{" "}
                      {order?.shippingAddress?.details || (isRtl ? "العنوان الافتراضي" : "Default Address")} (
                      {order?.shippingAddress?.phone || (isRtl ? "لا يوجد هاتف" : "No Phone")})
                    </div>
                    <div className="text-sm font-bold text-gray-900 mt-1 sm:mt-0">
                      {t("totalPrice")}{" "}
                      <span className="text-green-700 text-base">
                        {order.totalOrderPrice} {t("egp")}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center border border-gray-100 shadow-sm flex flex-col items-center">
            <img
              src={delvery}
              className="w-full max-w-xs h-56 object-contain mb-4 rounded-xl"
              alt="No orders"
            />
            <h3 className="text-xl font-bold text-gray-800 mb-1">
              {t("noOrdersTitle")}
            </h3>
            <p className="text-gray-500 text-sm max-w-sm mb-6">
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
    </div>
  );
}
