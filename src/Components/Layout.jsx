import { Link, NavLink, Outlet } from "react-router-dom";
import { ShoppingBag, ShieldCheck, User, LogOut } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { totalItems = 0, openDrawer = () => {} } = useCart() || {};
  const { currentUser = null, logout = () => {} } = useAuth() || {};

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="text-xl font-bold tracking-tight text-slate-900">
            Shop<span className="text-indigo-600">Ease</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-indigo-600 font-semibold" : "text-slate-700 hover:text-indigo-600"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? "text-indigo-600 font-semibold" : "text-slate-700 hover:text-indigo-600"
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? "text-indigo-600 font-semibold" : "text-slate-700 hover:text-indigo-600"
              }
            >
              Cart
            </NavLink>
            {currentUser?.role === "admin" && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  isActive
                    ? "text-indigo-600 font-semibold inline-flex items-center gap-1"
                    : "text-slate-700 hover:text-indigo-600 inline-flex items-center gap-1"
                }
              >
                <ShieldCheck className="w-4 h-4" />
                Admin
              </NavLink>
            )}
          </nav>

          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium bg-slate-100 text-slate-800 px-3 py-1.5 rounded-full">
                  <User className="w-3.5 h-3.5" />
                  {currentUser.name || currentUser.email}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="p-2 rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 transition cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-sm font-medium px-3.5 py-2 rounded-lg border border-slate-300 hover:border-indigo-600 hover:text-indigo-600 transition"
              >
                Login
              </Link>
            )}

            <button
              type="button"
              onClick={openDrawer}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 transition cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="bg-indigo-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>
            <strong className="text-white">ShopEase</strong> — E-Commerce Store in Bangladesh (৳)
          </p>
          <p className="text-slate-400 text-xs">
            Free shipping over ৳2,000 • COD, bKash & Nagad supported
          </p>
        </div>
      </footer>
    </div>
  );
}