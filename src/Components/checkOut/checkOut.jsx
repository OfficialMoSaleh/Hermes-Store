import React, { useContext, useEffect, useState } from "react";
import style from "./checkOut.module.css";
import { useFormik } from "formik";
import { BiLoaderCircle } from "react-icons/bi";
import { CartContext } from "../Context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import * as Yup from "yup";
import {
  FaMapMarkerAlt,
  FaCity,
  FaPhoneAlt,
  FaMoneyBillWave,
  FaCreditCard,
  FaCheckCircle,
} from "react-icons/fa";
import delvery from "../../assets/images/delev.jpg";

export default function CheckOut() {
  const [loadingCash, setLoadingCash] = useState(false);
  const [loadingVisa, setLoadingVisa] = useState(false);

  // Success Modal & 5-second countdown state
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [modalData, setModalData] = useState({
    title: "",
    text: "",
    redirectUrl: "/allorders",
    isExternal: false,
  });

  const { onlinePayment, cashPayment, cartId, cartItems, getCartItems } =
    useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!cartId) {
      getCartItems();
    }
  }, [cartId, getCartItems]);

  // 5-second countdown effect
  useEffect(() => {
    if (!showSuccessModal) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (modalData.isExternal && modalData.redirectUrl) {
            window.location.href = modalData.redirectUrl;
          } else {
            navigate("/allorders");
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showSuccessModal, modalData, navigate]);

  const validation = Yup.object({
    details: Yup.string()
      .required("Street address and building details are required")
      .min(3, "Minimum 3 characters")
      .max(150, "Maximum 150 characters"),
    city: Yup.string()
      .required("City is required")
      .min(2, "Minimum 2 characters")
      .max(40, "Maximum 40 characters"),
    phone: Yup.string()
      .required("Phone number is required")
      .matches(
        /^01[0125][0-9]{8}$/,
        "Please enter a valid Egyptian mobile number (e.g. 01012345678)"
      ),
  });

  const formik = useFormik({
    initialValues: {
      details: "",
      city: "",
      phone: "",
    },
    validationSchema: validation,
    onSubmit: () => {},
  });

  const handlePayment = async (type) => {
    const errors = await formik.validateForm();
    formik.setTouched({ details: true, city: true, phone: true });

    if (Object.keys(errors).length > 0) {
      toast.error("Please provide valid shipping details before proceeding.");
      return;
    }

    if (!cartItems?.products?.length && !cartId) {
      toast.error("Your cart is empty. Please add products first.");
      navigate("/products");
      return;
    }

    if (type === "cash") {
      setLoadingCash(true);
      try {
        const res = await cashPayment(cartId, formik.values);
        if (res?.status === "success") {
          toast.success("Order placed successfully! Cash on delivery.");
          setCountdown(5);
          setModalData({
            title: "Order Confirmed Successfully!",
            text: "Your order is confirmed and our delivery team is on the way! Thank you for shopping with Hermès Store.",
            redirectUrl: "/allorders",
            isExternal: false,
          });
          setShowSuccessModal(true);
        }
      } catch (err) {
        console.error("Cash payment failed:", err);
      } finally {
        setLoadingCash(false);
      }
    } else if (type === "visa") {
      setLoadingVisa(true);
      try {
        const res = await onlinePayment(cartId, formik.values);
        if (res?.status === "success" && res?.session?.url) {
          toast.success("Payment session created!");
          setCountdown(5);
          setModalData({
            title: "Payment Session Ready!",
            text: "Connecting to secure Stripe payment gateway. Please complete your transaction to finalize your order.",
            redirectUrl: res.session.url,
            isExternal: true,
          });
          setShowSuccessModal(true);
        } else {
          setLoadingVisa(false);
        }
      } catch (err) {
        console.error("Online payment failed:", err);
        setLoadingVisa(false);
      }
    }
  };

  const subtotal = cartItems?.totalCartPrice || 0;
  const shippingFee = 50;
  const total = subtotal + shippingFee;

  return (
    <div className="container mx-auto my-10 px-4">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-8">
        Checkout & Payment
      </h1>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Shipping Form */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-6 pb-2 border-b">
            Delivery Address Details
          </h2>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            {/* Address Details */}
            <div>
              <label htmlFor="details" className="block text-sm font-medium text-gray-700 mb-1">
                Detailed Address / Street
              </label>
              <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2.5 focus-within:border-green-600 transition-colors">
                <FaMapMarkerAlt className="text-gray-400 text-lg mr-2 shrink-0" />
                <input
                  id="details"
                  className="w-full outline-none text-gray-800 text-sm bg-transparent"
                  type="text"
                  name="details"
                  onBlur={formik.handleBlur}
                  value={formik.values.details}
                  onChange={formik.handleChange}
                  placeholder="e.g. 14 El-Tahrir St, Apartment 5"
                />
              </div>
              {formik.errors.details && formik.touched.details && (
                <p className="mt-1 text-xs text-red-600">{formik.errors.details}</p>
              )}
            </div>

            {/* City */}
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                City / Governorate
              </label>
              <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2.5 focus-within:border-green-600 transition-colors">
                <FaCity className="text-gray-400 text-lg mr-2 shrink-0" />
                <input
                  className="w-full outline-none text-gray-800 text-sm bg-transparent"
                  type="text"
                  name="city"
                  id="city"
                  onBlur={formik.handleBlur}
                  value={formik.values.city}
                  onChange={formik.handleChange}
                  placeholder="e.g. Cairo, Alexandria, Giza"
                />
              </div>
              {formik.errors.city && formik.touched.city && (
                <p className="mt-1 text-xs text-red-600">{formik.errors.city}</p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Contact Mobile Number
              </label>
              <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2.5 focus-within:border-green-600 transition-colors">
                <FaPhoneAlt className="text-gray-400 text-base mr-2 shrink-0" />
                <input
                  className="w-full outline-none text-gray-800 text-sm bg-transparent"
                  type="tel"
                  name="phone"
                  id="phone"
                  onBlur={formik.handleBlur}
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  placeholder="01XXXXXXXXX"
                />
              </div>
              {formik.errors.phone && formik.touched.phone && (
                <p className="mt-1 text-xs text-red-600">{formik.errors.phone}</p>
              )}
            </div>

            {/* Payment Options */}
            <div className="pt-4 border-t">
              <p className="text-sm font-semibold text-gray-800 mb-3">
                Select Payment Method:
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Cash on Delivery Button */}
                <button
                  onClick={() => handlePayment("cash")}
                  disabled={loadingCash || loadingVisa}
                  type="button"
                  className="flex-1 flex justify-center items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loadingCash ? (
                    <BiLoaderCircle className="animate-spin text-2xl" />
                  ) : (
                    <>
                      <FaMoneyBillWave className="text-lg" />
                      <span>Pay Cash on Delivery</span>
                    </>
                  )}
                </button>

                {/* Online Visa Button */}
                <button
                  onClick={() => handlePayment("visa")}
                  disabled={loadingCash || loadingVisa}
                  type="button"
                  className="flex-1 flex justify-center items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loadingVisa ? (
                    <BiLoaderCircle className="animate-spin text-2xl" />
                  ) : (
                    <>
                      <FaCreditCard className="text-lg" />
                      <span>Pay with Card (Visa/Mastercard)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Order Summary Card */}
        <div className="md:col-span-1 bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 pb-2 border-b">
            Order Review
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Items in Cart</span>
              <span className="font-semibold text-gray-800">
                {cartItems?.products?.length || 0}
              </span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-semibold text-gray-800">{subtotal} EGP</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Shipping Cost</span>
              <span className="font-semibold text-gray-800">{shippingFee} EGP</span>
            </div>

            <div className="border-t pt-3 flex justify-between items-center text-base">
              <div>
                <p className="font-bold text-gray-900">Total Due</p>
                <p className="text-xs text-gray-500">VAT Included</p>
              </div>
              <p className="text-lg font-bold text-green-700">{total} EGP</p>
            </div>
          </div>

          <div className="mt-6">
            <Link
              to="/cart"
              className="text-xs font-medium text-blue-600 hover:underline block text-center"
            >
              &larr; Return to Cart to modify items
            </Link>
          </div>
        </div>
      </div>

      {/* 5-Second Creative Delivery Image Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[2000] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl border border-gray-100 relative overflow-hidden animate-fadeIn">
            {/* Creative Delivery Image Container */}
            <div className="w-full h-52 sm:h-60 mb-5 rounded-2xl overflow-hidden bg-emerald-50/60 flex items-center justify-center p-4 relative border border-emerald-100">
              <img
                src={delvery}
                alt="Delivery in progress"
                className="max-h-full max-w-full object-contain drop-shadow-md"
              />
              <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                <FaCheckCircle className="text-xs" />
                <span>Confirmed</span>
              </div>
            </div>

            {/* Title & Subtitle */}
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-2">
              {modalData.title}
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm mb-5 leading-relaxed">
              {modalData.text}
            </p>

            {/* Countdown Bar & Timer */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 mb-5">
              <div className="flex items-center justify-between text-xs font-bold text-gray-700 mb-2">
                <span>
                  {modalData.isExternal
                    ? "Redirecting to payment gateway in..."
                    : "Redirecting to your orders in..."}
                </span>
                <span className="text-green-600 font-extrabold text-sm">
                  {countdown}s
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-green-600 h-full rounded-full transition-all duration-1000 ease-linear"
                  style={{ width: `${(countdown / 5) * 100}%` }}
                />
              </div>
            </div>

            {/* Direct Skip Button */}
            <button
              onClick={() => {
                if (modalData.isExternal && modalData.redirectUrl) {
                  window.location.href = modalData.redirectUrl;
                } else {
                  navigate("/allorders");
                }
              }}
              className="w-full py-3 px-6 rounded-xl bg-green-600 hover:bg-green-700 active:scale-98 text-white font-bold text-sm transition-all duration-200 shadow-md shadow-green-200 flex items-center justify-center gap-2"
            >
              <span>
                {modalData.isExternal ? "Proceed to Payment Now" : "View My Orders Now"}
              </span>
              <span>&rarr;</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

