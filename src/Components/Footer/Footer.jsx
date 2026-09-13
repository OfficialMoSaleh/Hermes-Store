import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaCreditCard,
  FaMoneyBillWave,
  FaShieldAlt,
  FaTruck,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("Thank you for subscribing to Hermès newsletter!");
    setEmail("");
  };

  return (
    <footer className="bg-slate-900 text-gray-300 pt-14 pb-8 mt-20 border-t border-slate-800">
      <div className="container mx-auto px-4">
        {/* Top Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-slate-800 text-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-green-600/10 border border-green-500/20 text-green-500 flex items-center justify-center text-xl shrink-0">
              <FaTruck />
            </div>
            <div>
              <h4 className="font-bold text-white">Fast Delivery</h4>
              <p className="text-gray-400 text-xs mt-0.5">Reliable shipping nationwide</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center text-xl shrink-0">
              <FaShieldAlt />
            </div>
            <div>
              <h4 className="font-bold text-white">Secure Checkout</h4>
              <p className="text-gray-400 text-xs mt-0.5">100% encrypted & protected</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-600/10 border border-amber-500/20 text-amber-400 flex items-center justify-center text-xl shrink-0">
              <FaMoneyBillWave />
            </div>
            <div>
              <h4 className="font-bold text-white">Cash on Delivery</h4>
              <p className="text-gray-400 text-xs mt-0.5">Pay upon package arrival</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/10 border border-purple-500/20 text-purple-400 flex items-center justify-center text-xl shrink-0">
              <FaCreditCard />
            </div>
            <div>
              <h4 className="font-bold text-white">Credit & Debit Cards</h4>
              <p className="text-gray-400 text-xs mt-0.5">Visa, Mastercard accepted</p>
            </div>
          </div>
        </div>

        {/* Middle Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <h2 className="text-2xl font-black tracking-wider text-white uppercase">
                Hermès <span className="text-green-500">Store</span>
              </h2>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Your premier online shopping destination for modern lifestyle, technology, fashion, and daily essentials.
            </p>
            <div className="pt-2">
              <p className="text-xs text-gray-500">
                Customer Support: <span className="text-gray-300 font-medium">+20 100 000 0000</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-green-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-green-400 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-green-400 transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-green-400 transition-colors">
                  Brands
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Account */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              Account & Orders
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/profile" className="hover:text-green-400 transition-colors">
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-green-400 transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-green-400 transition-colors">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/allorders" className="hover:text-green-400 transition-colors">
                  Track Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="space-y-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">
              Stay Connected
            </h3>
            <p className="text-xs text-gray-400">
              Subscribe to get exclusive discounts, new releases, and weekly deals.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white outline-none focus:border-green-500 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl text-xs transition-colors shadow-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Hermès Store. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="hover:text-gray-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-400 cursor-pointer">Shipping Rates</span>
          </div>
        </div>
      </div>
    </footer>
  );
}