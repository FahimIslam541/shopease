import { Outlet, Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Footer from './Footer';
import CartDrawer from './CartDrawer';

export default function Layout() {
  const { totalItems, openDrawer } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-indigo-600">
            ShopEase
          </Link>
          <div className="flex items-center gap-6 font-medium">
            <Link to="/" className="hover:text-indigo-600 transition">Home</Link>
            <Link to="/products" className="hover:text-indigo-600 transition">Products</Link>
            <button
              onClick={openDrawer}
              className="relative flex items-center hover:text-indigo-600 transition cursor-pointer"
              aria-label="Open shopping cart"
            >
              <ShoppingCart className="w-6 h-6" />
              <span className="ml-1 bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-grow max-w-6xl w-full mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Slide-out Cart Drawer */}
      <CartDrawer />

      {/* Professional Footer */}
      <Footer />
    </div>
  );
}
