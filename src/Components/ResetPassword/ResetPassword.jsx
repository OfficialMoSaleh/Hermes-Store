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
import { useTranslation } from "../Context/LanguageContext";

export default function ResetPassword() {
  const { resetPasswordApi, email } = useContext(userContext);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { t, isRtl } = useTranslation();
  const navigate = useNavigate();

  async function handleResetPassword(values) {
    setIsLoading(true);
    try {
      const res = await resetPasswordApi(values);
      if (res?.data?.token) {
        toast.success(
          isRtl
            ? "تم إعادة تعيين كلمة المرور بنجاح! يرجى تسجيل الدخول."
            : "Password reset successfully! Please log in."
        );
        navigate("/login");
      } else {
        toast.error(
          isRtl
            ? "فشل إعادة تعيين كلمة المرور. يرجى التحقق من البيانات المدخلة."
            : (res?.response?.data?.message || "Failed to reset password. Please verify your details.")
        );
      }
    } catch (err) {
      toast.error(
        err?.response?.data?.message || (isRtl ? "حدث خطأ أثناء التحديث" : "An error occurred")
      );
    } finally {
      setIsLoading(false);
    }
  }

  const validationSchema = Yup.object({
    email: Yup.string()
      .required(isRtl ? "البريد الإلكتروني مطلوب" : "Email address is required")
      .email(isRtl ? "يرجى إدخال بريد إلكتروني صحيح" : "Please enter a valid email address"),
    newPassword: Yup.string()
      .required(isRtl ? "كلمة المرور الجديدة مطلوبة" : "New password is required")
      .matches(
        /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
        isRtl
          ? "يجب ألا تقل كلمة المرور عن 8 خانات وتحتوي على أحرف كبيرة وصغيرة ورقم"
          : "Password must be at least 8 characters long with uppercase, lowercase, and a number"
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
          <h1 className="text-2xl font-bold text-gray-900">
            {t("newPasswordTitle")}
          </h1>
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            {t("newPasswordSub")}
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              {t("emailLabel")}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 ltr:left-0 rtl:right-0 ltr:pl-3.5 rtl:pr-3.5 flex items-center pointer-events-none text-gray-400">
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
                className={`w-full ltr:pl-10 ltr:pr-4 rtl:pr-10 rtl:pl-4 py-2.5 bg-gray-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 transition-all ${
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
              {isRtl ? "كلمة المرور الجديدة" : "New Password"}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 ltr:left-0 rtl:right-0 ltr:pl-3.5 rtl:pr-3.5 flex items-center pointer-events-none text-gray-400">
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
                className={`w-full ltr:pl-10 ltr:pr-11 rtl:pr-10 rtl:pl-11 py-2.5 bg-gray-50 border rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                  formik.touched.newPassword && formik.errors.newPassword
                    ? "border-red-500 focus:ring-red-200"
                    : "border-gray-200 focus:border-green-500 focus:ring-green-100"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 ltr:right-0 rtl:left-0 ltr:pr-3.5 rtl:pl-3.5 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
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
              t("resetPasswordBtn")
            )}
          </button>
        </form>

        {/* Back to Login */}
        <div className="mt-6 pt-6 border-t border-gray-100 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-600 hover:text-green-600 transition-colors"
          >
            <MdArrowBack className="text-base rtl:rotate-180" />
            {t("backToLogin")}
          </Link>
        </div>
      </div>
    </div>
  );
}

