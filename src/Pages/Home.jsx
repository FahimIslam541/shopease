import { Link } from 'react-router-dom';
import {
  Truck,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  ArrowRight,
  Layers,
} from 'lucide-react';
import Hero from '../Components/Hero';
import { PRODUCTS_Data } from '../Data/products';
import ProductCard from '../Components/ProductCard';

export default function Home() {
  const products = Array.isArray(PRODUCTS_Data) ? PRODUCTS_Data : [];

  // Featured & New Arrivals products
  const featuredProducts = products.slice(0, 4);
  const newArrivals =
    products.length > 4 ? products.slice(4, 8) : products.slice(0, 4);

  // Unique categories from PRODUCTS_Data
  const categories = [
    ...new Set(
      products
        .map((item) => item?.category)
        .filter((cat) => typeof cat === 'string' && cat.trim() !== '')
    ),
  ];

  return (
    <div className="space-y-20 pb-8">
      {/* 1. Hero Banner */}
      <Hero />

      {/* 2. Trust & Value Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex items-center gap-4">
            <div className="bg-indigo-50 p-3.5 rounded-xl text-indigo-600 shrink-0">
              <Truck className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Free Shipping</h3>
              <p className="text-sm text-slate-500 mt-0.5">
                On all orders over ৳2,000
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex items-center gap-4">
            <div className="bg-indigo-50 p-3.5 rounded-xl text-indigo-600 shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Secure Checkout</h3>
              <p className="text-sm text-slate-500 mt-0.5">
                COD, bKash & Nagad supported
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex items-center gap-4">
            <div className="bg-indigo-50 p-3.5 rounded-xl text-indigo-600 shrink-0">
              <RefreshCw className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Easy Returns</h3>
              <p className="text-sm text-slate-500 mt-0.5">
                Hassle-free return & support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Shop by Category */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                Categories
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Shop by Category
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              <span>Browse Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category}
                to="/products"
                className="group bg-white border border-slate-200/80 hover:border-indigo-500 rounded-2xl p-5 shadow-sm hover:shadow-md transition flex items-center justify-between"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-indigo-50 text-slate-700 group-hover:text-indigo-600 flex items-center justify-center shrink-0 transition">
                    <Layers className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-800 group-hover:text-indigo-600 truncate transition">
                    {category}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. Featured Products */}
      <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Top Picks
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Featured Products
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Mid-Page Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-slate-900 text-white px-6 py-10 sm:px-10 sm:py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-slate-800">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-400">
              <Sparkles className="w-4 h-4" />
              <span>Special Shopping Offer</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
              Upgrade Your Everyday Essentials with ShopEase
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Enjoy free shipping on orders over ৳2,000 and pay conveniently via Cash on Delivery, bKash, or Nagad.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-xl text-sm transition"
            >
              <span>Shop All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/cart"
              className="inline-flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-5 py-3 rounded-xl text-sm border border-slate-700 transition"
            >
              View Cart
            </Link>
          </div>
        </div>
      </section>

      {/* 6. New Arrivals / Curated Picks */}
      {newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                Fresh Additions
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              <span>Explore More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={`arrival-${product.id}`} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}