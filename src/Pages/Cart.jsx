import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const FREE_SHIPPING_THRESHOLD = 2000;
const STANDARD_SHIPPING_FEE = 120;

export default function Cart() {
  const cartCtx = useCart() || {};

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
    const raw =
      entry?.price ?? prod?.discountPrice ?? prod?.price ?? 0;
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
    if (typeof cartCtx.updateQuantity === "function") {
      return cartCtx.updateQuantity(id, qty - 1);
    }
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
    if (typeof cartCtx.deleteFromCart === "function") return cartCtx.deleteFromCart(id);
  };

  const subtotal = items.reduce(
    (sum, entry) => sum + getUnitPrice(entry) * getQuantity(entry),
    0
  );

  const totalCount = items.reduce(
    (sum, entry) => sum + getQuantity(entry),
    0
  );

  const deliveryFee =
    items.length === 0
      ? 0
      : subtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE;

  const grandTotal = subtotal + deliveryFee;

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Your cart is empty
        </h1>
        <p className="text-sm sm:text-base text-slate-500 max-w-md mx-auto">
          Browse ShopEase products and add your favorite items to see delivery and total calculation here.
        </p>
        <div className="pt-2">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Explore Products</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Shopping Cart
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {totalCount} {totalCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:underline self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>
      </div>

      {/* Free Shipping Progress Banner */}
      <div className="bg-indigo-50/80 border border-indigo-100 rounded-2xl px-4 py-3.5 flex items-center gap-3 text-sm text-slate-700">
        <Truck className="w-5 h-5 text-indigo-600 shrink-0" />
        {subtotal >= FREE_SHIPPING_THRESHOLD ? (
          <span>
            You unlocked <strong className="text-emerald-700">Free Shipping</strong> on this order!
          </span>
        ) : (
          <span>
            Add <strong className="text-slate-900">{formatBDT(remainingForFreeShipping)}</strong> more to get{" "}
            <strong className="text-indigo-700">Free Shipping</strong> (orders over {formatBDT(FREE_SHIPPING_THRESHOLD)}).
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((entry, idx) => {
            const prod = getProductObj(entry);
            const id = getItemId(entry) ?? idx;
            const title = prod.title || prod.name || "Product";
            const category = prod.category || "General";
            const img =
              prod.thumbnail ||
              prod.image ||
              (Array.isArray(prod.images) ? prod.images[0] : "") ||
              "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80";
            const qty = getQuantity(entry);
            const unitPrice = getUnitPrice(entry);
            const lineTotal = unitPrice * qty;

            return (
              <div
                key={id}
                className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Link
                    to={`/products/${prod.id ?? id}`}
                    className="w-20 h-20 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200/70"
                  >
                    <img
                      src={img}
                      alt={title}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="min-w-0 space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                      {category}
                    </span>
                    <Link
                      to={`/products/${prod.id ?? id}`}
                      className="block font-bold text-slate-900 hover:text-indigo-600 truncate transition"
                    >
                      {title}
                    </Link>
                    <p className="text-xs sm:text-sm font-medium text-slate-600">
                      Unit Price: <strong className="text-slate-900">{formatBDT(unitPrice)}</strong>
                    </p>
                  </div>
                </div>

                {/* Quantity & Line Total */}
                <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <div className="inline-flex items-center border border-slate-300 rounded-xl bg-slate-50 px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => handleDecrease(entry)}
                      aria-label="Decrease quantity"
                      className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-200 transition cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-bold text-slate-900">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleIncrease(entry)}
                      aria-label="Increase quantity"
                      className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-200 transition cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-[84px]">
                    <div className="text-sm sm:text-base font-extrabold text-slate-900">
                      {formatBDT(lineTotal)}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemove(entry)}
                    aria-label={`Remove ${title}`}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <aside className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5 sticky top-24">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
            Order Summary
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between text-slate-600">
              <span>Subtotal ({totalCount} items)</span>
              <span className="font-semibold text-slate-900">
                {formatBDT(subtotal)}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-600">
              <span>Delivery Charge</span>
              {deliveryFee === 0 ? (
                <span className="font-semibold text-emerald-600">Free</span>
              ) : (
                <span className="font-semibold text-slate-900">
                  {formatBDT(deliveryFee)}
                </span>
              )}
            </div>

            <div className="border-t border-slate-200 pt-3 flex items-center justify-between text-base">
              <span className="font-bold text-slate-900">Total</span>
              <span className="text-xl font-extrabold text-indigo-600">
                {formatBDT(grandTotal)}
              </span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="w-full inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 px-6 rounded-xl text-sm transition"
          >
            Proceed to Checkout
          </Link>

          <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Cash on Delivery (COD), bKash & Nagad supported</span>
          </div>
        </aside>
      </div>
    </div>
  );
}