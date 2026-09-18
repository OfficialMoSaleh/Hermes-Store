import React, { useContext, useState } from "react";
import style from "./Login.module.css";
import * as Yup from "yup";
import { useFormik } from "formik";
import { BiLoaderCircle } from "react-icons/bi";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { userContext } from "../Context/UserContext";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useTranslation } from "../Context/LanguageContext";

export default function Login() {
  const [inCorrect, setInCorrect] = useState(null);
  const [loading, setloading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { setUserData } = useContext(userContext);
  const { t, isRtl } = useTranslation();
  const navigate = useNavigate();

  async function handleLogin(values) {
    try {
      setloading(true);
      setInCorrect(null);
      let { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        values
      );
      localStorage.setItem("userToken", data.token);
      if (data?.user?.name) localStorage.setItem("userName", data.user.name);
      if (data?.user?.email) localStorage.setItem("userEmail", data.user.email);
      setUserData(data.token);
      navigate("/");
      window.location.reload();
    } catch (error) {
      setloading(false);
      const msg =
        error?.response?.data?.message ||
        (isRtl ? "البريد الإلكتروني أو كلمة المرور غير صحيحة." : "Invalid email or password. Please try again.");
      setInCorrect(msg);
    }
  }

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email(isRtl ? "صيغة البريد الإلكتروني غير صحيحة" : "Invalid email address")
      .required(isRtl ? "البريد الإلكتروني مطلوب" : "Email is required"),
    password: Yup.string().required(
      isRtl ? "كلمة المرور مطلوبة" : "Password is required"
    ),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: handleLogin,
  });

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
        {/* Left Visual Hero */}
        <div
          className={`hidden lg:flex w-1/2 p-12 flex-col justify-between relative bg-cover bg-center ${style.login_img_section}`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/85 via-black/75 to-emerald-950/85" />

          <div className="relative z-10">
            <span className="text-white text-2xl font-black tracking-wider uppercase border-b-2 border-green-500 pb-1 inline-block">
              {t("brandName")} {t("brandStore")}
            </span>
          </div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-white font-bold text-4xl leading-tight">
              {t("welcomeBack")}
            </h2>
            <p className="text-gray-200 text-base leading-relaxed">
              {t("welcomeBackSub")}
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-sm text-gray-300">
            <span>{t("noAccountYet")}</span>
            <Link
              to="/register"
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors duration-200 shadow-sm"
            >
              {t("register")}
            </Link>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
          <div className="mb-8 text-center lg:text-left rtl:lg:text-right">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              {t("signInTitle")}
            </h1>
            <p className="text-gray-500 text-sm">
              {t("signInSub")}
            </p>
          </div>

          {inCorrect && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
              <span>{inCorrect}</span>
            </div>
          )}

          <form onSubmit={formik.handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 mb-1"
              >
                {t("emailLabel")}
              </label>
              <div className="flex items-center border border-gray-300 rounded-xl px-3.5 py-3 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100 transition-all bg-gray-50/50">
                <MdOutlineAlternateEmail className="text-gray-400 text-lg ltr:mr-2.5 rtl:ml-2.5 shrink-0" />
                <input
                  id="email"
                  className="w-full outline-none text-gray-800 text-sm bg-transparent"
                  type="email"
                  name="email"
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  placeholder="name@example.com"
                />
              </div>
              {formik.errors.email && formik.touched.email && (
                <p className="mt-1.5 text-xs text-red-600 font-medium">
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-700"
                >
                  {t("passwordLabel")}
                </label>
                <Link
                  to="/forgetpassword"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                >
                  {t("forgotPassword")}
                </Link>
              </div>

              <div className="flex items-center border border-gray-300 rounded-xl px-3.5 py-3 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100 transition-all bg-gray-50/50">
                <RiLockPasswordFill className="text-gray-400 text-lg ltr:mr-2.5 rtl:ml-2.5 shrink-0" />
                <input
                  className="w-full outline-none text-gray-800 text-sm bg-transparent"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  id="password"
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-600 focus:outline-none ltr:ml-2 rtl:mr-2"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {formik.errors.password && formik.touched.password && (
                <p className="mt-1.5 text-xs text-red-600 font-medium">
                  {formik.errors.password}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2 mt-6 disabled:opacity-60 disabled:cursor-not-allowed text-base shadow-sm"
            >
              {loading ? (
                <>
                  <BiLoaderCircle className="animate-spin text-2xl" />
                  <span>{t("signingIn")}</span>
                </>
              ) : (
                t("signIn")
              )}
            </button>

            <div className="text-center pt-2 lg:hidden">
              <p className="text-sm text-gray-600">
                {t("noAccountYet")}{" "}
                <Link
                  to="/register"
                  className="font-semibold text-green-600 hover:underline"
                >
                  {t("register")}
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
