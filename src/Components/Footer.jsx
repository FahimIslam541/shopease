import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2 text-2xl font-extrabold text-white tracking-tight">
              <ShoppingBag className="w-7 h-7 text-indigo-500" />
              <span>Shop<span className="text-indigo-500">Ease</span></span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your one-stop destination for quality electronics, fashion, and everyday essentials. Making online shopping simple, fast, and secure.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-indigo-400 transition">Home</Link></li>
              <li><Link to="/products" className="hover:text-indigo-400 transition">All Products</Link></li>
              <li><Link to="/cart" className="hover:text-indigo-400 transition">Shopping Cart</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-4">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#featured" className="hover:text-indigo-400 transition">Featured Deals</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-4">
              Stay Updated
            </h3>
            <p className="text-sm text-gray-400 mb-3">
              Subscribe to get special offers, free giveaways, and new arrival updates.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email..."
                className="w-full bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
          <div className="flex space-x-4">
            <span>Cash on Delivery</span>
            <span>•</span>
            <span>Secure Card Payment</span>
            <span>•</span>
            <span>24/7 Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
