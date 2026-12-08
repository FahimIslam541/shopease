import Hero from '../components/Hero';
import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featuredProducts = PRODUCTS_DATA.slice(0, 4);

  return (
    <div className="space-y-16">
      {/* Hero Banner */}
      <Hero />

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-indigo-50 p-3 rounded-xl text-indigo-600">
            <Truck className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Free Shipping</h3>
            <p className="text-sm text-gray-500">On all orders over $50</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-indigo-50 p-3 rounded-xl text-indigo-600">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Secure Checkout</h3>
            <p className="text-sm text-gray-500">100% protected payments</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-indigo-50 p-3 rounded-xl text-indigo-600">
            <RefreshCw className="w-7 h-7" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Easy Returns</h3>
            <p className="text-sm text-gray-500">30-day return guarantee</p>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div id="featured">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <Link to="/products" className="text-indigo-600 font-semibold hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
