import { Outlet, Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Layout() {
  const { totalItems } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-indigo-600">
            ShopEase
          </Link>
          <div className="flex items-center gap-6 font-medium">
            <Link to="/" className="hover:text-indigo-600">Home</Link>
            <Link to="/products" className="hover:text-indigo-600">Products</Link>
            <Link to="/cart" className="relative flex items-center hover:text-indigo-600">
              <ShoppingCart className="w-6 h-6" />
              <span className="ml-1 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-grow max-w-6xl w-full mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-gray-900 text-gray-300 text-center py-6">
        <p>© 2026 ShopEase. Built with React Router & Tailwind CSS.</p>
      </footer>
    </div>
  );
}
