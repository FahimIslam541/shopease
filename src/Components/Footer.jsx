import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  Truck,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        {/* ১. ডেলিভারি, রিটার্ন ও পেমেন্ট সুবিধা বক্স */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-12 mb-12 border-b border-slate-800">
          <div className="flex items-start gap-3 bg-slate-800/60 border border-slate-800 rounded-xl p-4">
            <Truck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white text-sm font-semibold">
                Free Shipping Over ৳2,000
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Fast and reliable delivery across Bangladesh with careful packaging.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-slate-800/60 border border-slate-800 rounded-xl p-4">
            <RotateCcw className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white text-sm font-semibold">
                Easy Return & Support
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Hassle-free support if your order has any sizing or product issue.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-slate-800/60 border border-slate-800 rounded-xl p-4">
            <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white text-sm font-semibold">
                COD, bKash & Nagad Supported
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Flexible local payment options and a smooth cart experience.
              </p>
            </div>
          </div>
        </div>

        {/* ২. মূল ৪ কলামের সেকশন */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Contact */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-white"
            >
              <ShoppingBag className="w-6 h-6 text-indigo-500" />
              <span>
                Shop<span className="text-indigo-500">Ease</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              E-Commerce Store in Bangladesh (৳) offering quality electronics,
              lifestyle items, and daily essentials.
            </p>
            <div className="space-y-2 text-xs text-slate-300 pt-1">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>support@shopease.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
                <a href="tel:01793323886" className="hover:text-indigo-400 transition">
                  01793323886
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-indigo-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-indigo-400 transition">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-indigo-400 transition">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-indigo-400 transition">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Shopping Info */}
          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-4">
              Shopping Info
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Free shipping over ৳2,000</li>
              <li>Cash on Delivery (COD)</li>
              <li>bKash & Nagad accepted</li>
              <li>Daily customer assistance</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-4">
              Stay Updated
            </h3>
            <p className="text-sm text-slate-400 mb-3 leading-relaxed">
              Get updates on new arrivals, seasonal offers, and restocks.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email"
                className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition cursor-pointer shrink-0"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-400 mt-2">
                Thanks for subscribing to ShopEase updates!
              </p>
            )}
          </div>
        </div>

        {/* ৩. নিচের কপিরাইট ও পেমেন্ট বার */}
        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            <strong className="text-white">ShopEase</strong> — E-Commerce Store in Bangladesh (৳) • © {new Date().getFullYear()} All rights reserved.
          </p>
          <p className="text-slate-400">
            Free shipping over ৳2,000 • COD, bKash & Nagad supported
          </p>
        </div>
      </div>
    </footer>
  );
}