import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    cart,
    isDrawerOpen,
    closeDrawer,
    updateQty,
    removeFromCart,
    totalPrice,
    totalItems,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* ব্যাকগ্রাউন্ড ডার্ক ওভারলে */}
      <div
        onClick={closeDrawer}
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      {/* ডানপাশের স্লাইড-আউট প্যানেল */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* ড্রয়ার হেডার */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/70">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-gray-900">
                Your Cart ({totalItems})
              </h2>
            </div>
            <button
              onClick={closeDrawer}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200/60 transition cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* কার্ট আইটেম লিস্ট */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="bg-indigo-50 p-4 rounded-full text-indigo-600 mb-4">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Your cart is empty</h3>
                <p className="text-sm text-gray-500 mt-1 mb-6 max-w-xs">
                  Looks like you haven&apos;t added anything to your cart yet.
                </p>
                <Link
                  to="/products"
                  onClick={closeDrawer}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl transition"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 bg-white p-3 rounded-xl border border-gray-100 shadow-2xs"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-20 h-20 object-contain bg-slate-100 rounded-lg p-2 shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <Link
                          to={`/products/${item.id}`}
                          onClick={closeDrawer}
                          className="font-semibold text-gray-900 text-sm line-clamp-1 hover:text-indigo-600"
                        >
                          {item.title}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 transition cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-emerald-700 font-bold text-sm mt-0.5">
                        ৳{(Number(item.price) * item.qty).toLocaleString()}
                      </p>
                    </div>

                    {/* পরিমাণ বাড়ানো/কমানোর বাটন */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-semibold w-6 text-center">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* ড্রয়ার ফুটার ও চেকআউট বাটন */}
          {cart.length > 0 && (
            <div className="border-t border-gray-100 px-6 py-5 bg-gray-50/80 space-y-4">
              <div className="flex justify-between items-center text-base font-bold text-gray-900">
                <span>Subtotal</span>
                <span className="text-xl font-extrabold text-emerald-700">
                  ৳{totalPrice.toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-gray-500">
                ৳২,০০০-এর বেশি অর্ডারে ফ্রি ডেলিভারি (নতুবা ৳৬০ ডেলিভারি চার্জ)।
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                <Link
                  to="/cart"
                  onClick={closeDrawer}
                  className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-md transition"
                >
                  View Cart &amp; Checkout <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}