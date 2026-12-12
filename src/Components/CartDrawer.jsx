import { Link } from "react-router-dom";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const FREE_SHIPPING_THRESHOLD = 2000;
const STANDARD_SHIPPING_FEE = 120;

export default function CartDrawer(props) {
  const cartCtx = useCart() || {};

  const isOpen =
    props.isOpen ??
    cartCtx.isDrawerOpen ??
    cartCtx.drawerOpen ??
    cartCtx.isOpen ??
    false;

  const handleClose = () => {
    if (typeof props.onClose === "function") return props.onClose();
    if (typeof cartCtx.closeDrawer === "function") return cartCtx.closeDrawer();
    if (typeof cartCtx.setIsDrawerOpen === "function") {
      return cartCtx.setIsDrawerOpen(false);
    }
    if (typeof cartCtx.toggleDrawer === "function") return cartCtx.toggleDrawer();
  };

  if (!isOpen) return null;

  const items = Array.isArray(cartCtx.cartItems)
    ? cartCtx.cartItems
    : Array.isArray(cartCtx.cart)
      ? cartCtx.cart
      : Array.isArray(cartCtx.items)
        ? cartCtx.items
        : [];

  const formatBDT = (amount) =>
    `৳${Number(amount || 0).toLocaleString("en-BD")}`;

  const getItemId = (entry) =>
    entry?.product?.id ?? entry?.id ?? entry?._id;

  const getProductObj = (entry) => entry?.product || entry || {};

  const getQuantity = (entry) => {
    const q = Number(entry?.quantity ?? entry?.qty ?? 1);
    return Number.isFinite(q) && q > 0 ? q : 1;
  };

  const getUnitPrice = (entry) => {
    const prod = getProductObj(entry);
    const raw = entry?.price ?? prod?.discountPrice ?? prod?.price ?? 0;
    const cleaned = String(raw).replace(/[^0-9.]/g, "");
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : 0;
  };

  const handleIncrease = (entry) => {
    const id = getItemId(entry);
    const qty = getQuantity(entry);
    if (typeof cartCtx.increaseQty === "function") return cartCtx.increaseQty(id);
    if (typeof cartCtx.incrementQuantity === "function") return cartCtx.incrementQuantity(id);
    if (typeof cartCtx.updateQuantity === "function") return cartCtx.updateQuantity(id, qty + 1);
    if (typeof cartCtx.setQuantity === "function") return cartCtx.setQuantity(id, qty + 1);
    if (typeof cartCtx.addToCart === "function") cartCtx.addToCart(getProductObj(entry));
  };

  const handleDecrease = (entry) => {
    const id = getItemId(entry);
    const qty = getQuantity(entry);
    if (typeof cartCtx.decreaseQty === "function") return cartCtx.decreaseQty(id);
    if (typeof cartCtx.decrementQuantity === "function") return cartCtx.decrementQuantity(id);
    if (typeof cartCtx.updateQuantity === "function") return cartCtx.updateQuantity(id, qty - 1);
    if (typeof cartCtx.setQuantity === "function") {
      return cartCtx.setQuantity(id, Math.max(0, qty - 1));
    }
    if (qty <= 1 && typeof cartCtx.removeFromCart === "function") {
      cartCtx.removeFromCart(id);
    }
  };

  const handleRemove = (entry) => {
    const id = getItemId(entry);
    if (typeof cartCtx.removeFromCart === "function") return cartCtx.removeFromCart(id);
    if (typeof cartCtx.removeItem === "function") return cartCtx.removeItem(id);
  };

  const subtotal = items.reduce(
    (sum, entry) => sum + getUnitPrice(entry) * getQuantity(entry),
    0
  );

  const deliveryFee =
    items.length === 0
      ? 0
      : subtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE;

  const grandTotal = subtotal + deliveryFee;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-slate-200">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">Your Cart</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart drawer"
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <p className="text-slate-600 font-semibold">Your cart is empty</p>
              <p className="text-xs text-slate-400 max-w-xs">
                Add products from the catalog to calculate delivery and total in ৳.
              </p>
              <Link
                to="/products"
                onClick={handleClose}
                className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            items.map((entry, idx) => {
              const prod = getProductObj(entry);
              const id = getItemId(entry) ?? idx;
              const title = prod.title || prod.name || "Product";
              const img =
                prod.thumbnail ||
                prod.image ||
                (Array.isArray(prod.images) ? prod.images[0] : "") ||
                "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&q=80";
              const qty = getQuantity(entry);
              const unitPrice = getUnitPrice(entry);

              return (
                <div
                  key={id}
                  className="flex items-center gap-3.5 bg-slate-50 border border-slate-200/80 rounded-xl p-3"
                >
                  <img
                    src={img}
                    alt={title}
                    className="w-16 h-16 rounded-lg object-cover bg-white border border-slate-200 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 truncate">
                      {title}
                    </h3>
                    <p className="text-xs font-bold text-indigo-600 mt-0.5">
                      {formatBDT(unitPrice * qty)}
                    </p>

                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center border border-slate-300 rounded-lg bg-white">
                        <button
                          type="button"
                          onClick={() => handleDecrease(entry)}
                          aria-label="Decrease quantity"
                          className="p-1 text-slate-700 hover:bg-slate-100 rounded-l-lg cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-slate-900">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleIncrease(entry)}
                          aria-label="Increase quantity"
                          className="p-1 text-slate-700 hover:bg-slate-100 rounded-r-lg cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemove(entry)}
                        aria-label={`Remove ${title}`}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50/70 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">
                  {formatBDT(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery (Free over ৳2,000)</span>
                {deliveryFee === 0 ? (
                  <span className="font-semibold text-emerald-600">Free</span>
                ) : (
                  <span className="font-semibold text-slate-900">
                    {formatBDT(deliveryFee)}
                  </span>
                )}
              </div>
              <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>Total</span>
                <span className="text-indigo-600">{formatBDT(grandTotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={handleClose}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs sm:text-sm font-semibold transition"
              >
                View Cart
              </Link>
              <Link
                to="/checkout"
                onClick={handleClose}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}