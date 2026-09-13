import React, { useContext, useState } from "react";
import { userContext } from "../Context/UserContext";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useFormik } from "formik";
import * as Yup from "yup";
import { BiLoaderCircle } from "react-icons/bi";
import { RiLockPasswordLine } from "react-icons/ri";
import { MdOutlineAlternateEmail, MdArrowBack } from "react-icons/md";
import { FaEye, FaEyeSlash, FaKey } from "react-icons/fa";

export default function ResetPassword() {
  const { resetPasswordApi, email } = useContext(userContext);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  async function handleResetPassword(values) {
    setIsLoading(true);
    try {
      const res = await resetPasswordApi(values);
      if (res?.data?.token) {
        toast.success("Password reset successfully! Please log in.");
        navigate("/login");
      } else {
        toast.error(
          res?.response?.data?.message || "Failed to reset password. Please verify your details."
        );
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  }

  const validationSchema = Yup.object({
    email: Yup.string()
      .required("Email address is required")
      .email("Please enter a valid email address"),
    newPassword: Yup.string()
      .required("New password is required")
      .matches(
        /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
        "Password must be at least 8 characters long with uppercase, lowercase, and a number"
      ),
  });

  const formik = useFormik({
    initialValues: {
      email: email != null ? email : "",
      newPassword: "",
    },
    onSubmit: handleResetPassword,
    validationSchema,
  });

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 bg-gray-50/50">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8">
        {/* Icon & Title */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl mx-auto flex items-center justify-center text-2xl mb-3 shadow-inner">
            <FaKey />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Set New Password</h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            Create a strong, secure new password for your account
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {/* Email Field */}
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
                onBlur={formik.handleBlur}
                value={formik.values.email}
                onChange={formik.handleChange}
                placeholder="name@example.com"
                className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                  formik.touched.email && formik.errors.email
                    ? "border-red-500 focus:ring-red-200"
                    : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                }`}
              />
            </div>
            {formik.errors.email && formik.touched.email && (
              <p className="text-red-500 text-xs mt-1.5">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* New Password Field */}
          <div>
            <label
              htmlFor="newPassword"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              New Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <RiLockPasswordLine className="text-lg" />
              </div>
              <input
                id="newPassword"
                name="newPassword"
                type={showPassword ? "text" : "password"}
                onBlur={formik.handleBlur}
                value={formik.values.newPassword}
                onChange={formik.handleChange}
                placeholder="••••••••"
                className={`w-full pl-10 pr-11 py-2.5 bg-gray-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                  formik.touched.newPassword && formik.errors.newPassword
                    ? "border-red-500 focus:ring-red-200"
                    : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                tabIndex={-1}
              >
                {showPassword ? (
                  <FaEyeSlash className="text-sm" />
                ) : (
                  <FaEye className="text-sm" />
                )}
              </button>
            </div>
            {formik.errors.newPassword && formik.touched.newPassword && (
              <p className="text-red-500 text-xs mt-1.5">
                {formik.errors.newPassword}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 hover:bg-green-700 active:scale-98 text-white font-semibold py-2.5 rounded-xl transition-all duration-200 shadow-md shadow-green-200 flex items-center justify-center gap-2 text-sm disabled:opacity-60 mt-2"
          >
            {isLoading ? (
              <BiLoaderCircle className="animate-spin text-xl" />
            ) : (
              "Confirm & Reset Password"
            )}
          </button>
        </form>

        {/* Back to Login */}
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

