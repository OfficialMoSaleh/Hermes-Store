import React, { useContext, useState } from "react";
import style from "./Register.module.css";
import * as Yup from "yup";
import { useFormik } from "formik";
import { BiLoaderCircle } from "react-icons/bi";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { userContext } from "../Context/UserContext";
import { FaUser, FaPhoneAlt, FaEye, FaEyeSlash } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";

export default function Register() {
  const [existEmail, setExistEmail] = useState(null);
  const [loading, setloading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const { setUserData } = useContext(userContext);
  const navigate = useNavigate();

  async function handleRegister(values) {
    try {
      setloading(true);
      setExistEmail(null);
      let { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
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
        error?.response?.data?.message || "Registration failed. Please check your details.";
      setExistEmail(msg);
    }
  }

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .max(25, "Name must not exceed 25 characters")
      .required("Name is required"),
    email: Yup.string()
      .email("Please enter a valid email address")
      .required("Email is required"),
    password: Yup.string()
      .matches(
        /^[A-Z][\w]{5,15}$/,
        "Password must start with an uppercase letter and be 6-16 characters (e.g. Ahmed123)"
      )
      .required("Password is required"),
    rePassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords do not match")
      .required("Please confirm your password"),
    phone: Yup.string()
      .matches(
        /^(002|\+2)?01[0125][0-9]{8}$/,
        "Please enter a valid Egyptian mobile number (e.g. 01012345678)"
      )
      .required("Phone number is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema: validationSchema,
    onSubmit: handleRegister,
  });

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
        {/* Left Visual Hero */}
        <div
          className={`hidden lg:flex w-1/2 p-12 flex-col justify-between relative bg-cover bg-center ${style.login_img_section}`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/85 via-black/75 to-blue-950/85" />

          <div className="relative z-10">
            <span className="text-white text-2xl font-black tracking-wider uppercase border-b-2 border-green-500 pb-1 inline-block">
              Hermès Store
            </span>
          </div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-white font-bold text-4xl leading-tight">
              Create an Account
            </h2>
            <p className="text-gray-200 text-base leading-relaxed">
              Join our exclusive membership today. Enjoy faster checkouts, tailored recommendations, and order tracking.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-sm text-gray-300">
            <span>Already have an account?</span>
            <Link
              to="/login"
              className="px-4 py-2 bg-white/20 hover:bg-white hover:text-gray-900 text-white font-semibold rounded-xl transition-all duration-200 border border-white/30"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
          <div className="mb-6 text-center lg:text-left">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Sign Up for Hermès
            </h1>
            <p className="text-gray-500 text-sm">
              Fill in your details below to create your free account
            </p>
          </div>

          {existEmail && (
            <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
              <span>{existEmail}</span>
            </div>
          )}

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1"
              >
                Full Name
              </label>
              <div className="flex items-center border border-gray-300 rounded-xl px-3.5 py-2.5 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100 transition-all bg-gray-50/50">
                <FaUser className="text-gray-400 text-base mr-2.5 shrink-0" />
                <input
                  id="name"
                  className="w-full outline-none text-gray-800 text-sm bg-transparent"
                  type="text"
                  name="name"
                  onBlur={formik.handleBlur}
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  placeholder="e.g. Ahmed Ali"
                />
              </div>
              {formik.errors.name && formik.touched.name && (
                <p className="mt-1 text-xs text-red-600 font-medium">
                  {formik.errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1"
              >
                Email Address
              </label>
              <div className="flex items-center border border-gray-300 rounded-xl px-3.5 py-2.5 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100 transition-all bg-gray-50/50">
                <MdOutlineAlternateEmail className="text-gray-400 text-base mr-2.5 shrink-0" />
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
                <p className="mt-1 text-xs text-red-600 font-medium">
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1"
              >
                Mobile Number
              </label>
              <div className="flex items-center border border-gray-300 rounded-xl px-3.5 py-2.5 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100 transition-all bg-gray-50/50">
                <FaPhoneAlt className="text-gray-400 text-sm mr-2.5 shrink-0" />
                <input
                  id="phone"
                  className="w-full outline-none text-gray-800 text-sm bg-transparent"
                  type="tel"
                  name="phone"
                  onBlur={formik.handleBlur}
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  placeholder="01XXXXXXXXX"
                />
              </div>
              {formik.errors.phone && formik.touched.phone && (
                <p className="mt-1 text-xs text-red-600 font-medium">
                  {formik.errors.phone}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1"
              >
                Password
              </label>
              <div className="flex items-center border border-gray-300 rounded-xl px-3.5 py-2.5 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100 transition-all bg-gray-50/50">
                <RiLockPasswordFill className="text-gray-400 text-base mr-2.5 shrink-0" />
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
                  className="text-gray-400 hover:text-gray-600 focus:outline-none ml-2"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {formik.errors.password && formik.touched.password && (
                <p className="mt-1 text-xs text-red-600 font-medium">
                  {formik.errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="rePassword"
                className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1"
              >
                Confirm Password
              </label>
              <div className="flex items-center border border-gray-300 rounded-xl px-3.5 py-2.5 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100 transition-all bg-gray-50/50">
                <RiLockPasswordFill className="text-gray-400 text-base mr-2.5 shrink-0" />
                <input
                  className="w-full outline-none text-gray-800 text-sm bg-transparent"
                  type={showRePassword ? "text" : "password"}
                  name="rePassword"
                  id="rePassword"
                  onBlur={formik.handleBlur}
                  value={formik.values.rePassword}
                  onChange={formik.handleChange}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowRePassword(!showRePassword)}
                  className="text-gray-400 hover:text-gray-600 focus:outline-none ml-2"
                >
                  {showRePassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {formik.errors.rePassword && formik.touched.rePassword && (
                <p className="mt-1 text-xs text-red-600 font-medium">
                  {formik.errors.rePassword}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2 mt-4 disabled:opacity-60 disabled:cursor-not-allowed text-base shadow-sm"
            >
              {loading ? (
                <>
                  <BiLoaderCircle className="animate-spin text-2xl" />
                  <span>Creating Account...</span>
                </>
              ) : (
                "Create Account"
              )}
            </button>

            <div className="text-center pt-2">
              <p className="text-sm text-gray-600">
                Already registered?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-green-600 hover:underline"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
