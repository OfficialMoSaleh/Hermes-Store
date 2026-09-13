import React, { useContext, useState } from "react";
import * as Yup from "yup";
import { useFormik } from "formik";
import { userContext } from "../Context/UserContext";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { BiLoaderCircle } from "react-icons/bi";
import { MdOutlineAlternateEmail, MdOutlineSecurity, MdArrowBack } from "react-icons/md";
import { FaShieldAlt } from "react-icons/fa";

export default function ForgetPassword() {
  const { forgetPasswordApi, verifyResetCodeApi, setEmail } =
    useContext(userContext);
  const [isLoading, setIsLoading] = useState(false);
  const [isResetCode, setIsResetCode] = useState(false);
  const navigate = useNavigate();

  const validationMail = Yup.object({
    email: Yup.string()
      .required("Email address is required")
      .email("Please enter a valid email address"),
  });

  const formik1 = useFormik({
    initialValues: {
      email: "",
    },
    onSubmit: handleForgetPassword,
    validationSchema: validationMail,
  });

  async function handleForgetPassword(values) {
    setIsLoading(true);
    try {
      const res = await forgetPasswordApi(values);
      if (res?.data?.statusMsg === "success") {
        setIsResetCode(true);
        setEmail(values.email);
        toast.success(res?.data?.message || "Reset code sent to your email!");
      } else {
        setIsResetCode(false);
        toast.error(
          res?.response?.data?.message || "Failed to send reset code. Please try again."
        );
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  }

  const validationCode = Yup.object({
    resetCode: Yup.string()
      .required("Verification code is required")
      .matches(/^[0-9]+$/, "Verification code must contain only numbers"),
  });

  const formik2 = useFormik({
    initialValues: {
      resetCode: "",
    },
    onSubmit: handleResetCode,
    validationSchema: validationCode,
  });

  async function handleResetCode(values) {
    setIsLoading(true);
    try {
      const res = await verifyResetCodeApi(values);
      if (res?.data?.status === "Success") {
        toast.success("Code verified successfully!");
        navigate("/resetpassword");
      } else {
        toast.error(
          res?.response?.data?.message || "Invalid or expired verification code."
        );
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 bg-gray-50/50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8">
        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
              !isResetCode
                ? "bg-green-600 text-white shadow-md shadow-green-200"
                : "bg-green-100 text-green-800"
            }`}
          >
            1
          </div>
          <div className="w-12 h-0.5 bg-gray-200" />
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
              isResetCode
                ? "bg-green-600 text-white shadow-md shadow-green-200"
                : "bg-gray-100 text-gray-400"
            }`}
          >
            2
          </div>
        </div>

        {/* Icon & Title */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl mx-auto flex items-center justify-center text-2xl mb-3 shadow-inner">
            {isResetCode ? <MdOutlineSecurity /> : <FaShieldAlt />}
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isResetCode ? "Verify Code" : "Forgot Password?"}
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            {isResetCode
              ? "Enter the 6-digit security code sent to your email"
              : "No worries! Enter your registered email to receive a recovery code"}
          </p>
        </div>

        {isResetCode ? (
          <form onSubmit={formik2.handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="resetCode"
                className="block text-xs font-semibold text-gray-700 mb-1.5"
              >
                Verification Code
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <MdOutlineSecurity className="text-lg" />
                </div>
                <input
                  id="resetCode"
                  name="resetCode"
                  type="text"
                  maxLength={6}
                  onBlur={formik2.handleBlur}
                  value={formik2.values.resetCode}
                  onChange={formik2.handleChange}
                  placeholder="Enter 6-digit code"
                  className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-xl text-sm tracking-widest text-center font-bold focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    formik2.touched.resetCode && formik2.errors.resetCode
                      ? "border-red-500 focus:ring-red-200"
                      : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                  }`}
                />
              </div>
              {formik2.errors.resetCode && formik2.touched.resetCode && (
                <p className="text-red-500 text-xs mt-1.5">
                  {formik2.errors.resetCode}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 hover:bg-green-700 active:scale-98 text-white font-semibold py-2.5 rounded-xl transition-all duration-200 shadow-md shadow-green-200 flex items-center justify-center gap-2 text-sm disabled:opacity-60"
            >
              {isLoading ? (
                <BiLoaderCircle className="animate-spin text-xl" />
              ) : (
                "Verify Code"
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsResetCode(false)}
              className="w-full text-xs text-gray-500 hover:text-gray-700 font-medium py-1 transition-colors"
            >
              Didn't receive a code? Re-enter email
            </button>
          </form>
        ) : (
          <form onSubmit={formik1.handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-gray-700 mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <MdOutlineAlternateEmail className="text-lg" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  onBlur={formik1.handleBlur}
                  value={formik1.values.email}
                  onChange={formik1.handleChange}
                  placeholder="name@example.com"
                  className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                    formik1.touched.email && formik1.errors.email
                      ? "border-red-500 focus:ring-red-200"
                      : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                  }`}
                />
              </div>
              {formik1.errors.email && formik1.touched.email && (
                <p className="text-red-500 text-xs mt-1.5">
                  {formik1.errors.email}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 hover:bg-green-700 active:scale-98 text-white font-semibold py-2.5 rounded-xl transition-all duration-200 shadow-md shadow-green-200 flex items-center justify-center gap-2 text-sm disabled:opacity-60"
            >
              {isLoading ? (
                <BiLoaderCircle className="animate-spin text-xl" />
              ) : (
                "Send Reset Code"
              )}
            </button>
          </form>
        )}

        {/* Back to Login Link */}
        <div className="mt-6 pt-6 border-t border-gray-100 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-600 hover:text-green-600 transition-colors"
          >
            <MdArrowBack className="text-base" />
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}

