import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Phone,
  MapPin,
  CreditCard,
  Truck,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const FREE_SHIPPING_THRESHOLD = 2000;
const STANDARD_SHIPPING_FEE = 120;
const SUPPORT_PHONE = "01793323886";

export default function Checkout() {
  const cartCtx = useCart() || {};

  const items = Array.isArray(cartCtx.cartItems)
    ? cartCtx.cartItems
    : Array.isArray(cartCtx.cart)
      ? cartCtx.cart
      : Array.isArray(cartCtx.items)
        ? cartCtx.items
        : [];

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Dhaka");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [walletNumber, setWalletNumber] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);

  const formatBDT = (amount) =>
    `৳${Number(amount || 0).toLocaleString("en-BD")}`;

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

  const subtotal = items.reduce(
    (sum, entry) => sum + getUnitPrice(entry) * getQuantity(entry),
    0
  );

  const totalQuantity = items.reduce(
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

  const clearCartSafe = () => {
    if (typeof cartCtx.clearCart === "function") return cartCtx.clearCart();
    if (typeof cartCtx.emptyCart === "function") return cartCtx.emptyCart();
    if (typeof cartCtx.resetCart === "function") return cartCtx.resetCart();
    if (typeof cartCtx.setCartItems === "function") return cartCtx.setCartItems([]);
    if (typeof cartCtx.setCart === "function") return cartCtx.setCart([]);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    if (!phone.trim() || phone.trim().length < 10) {
      setErrorMsg("Please enter a valid contact phone number.");
      return;
    }

    if (!address.trim()) {
      setErrorMsg("Please enter your delivery address.");
      return;
    }

    if (
      (paymentMethod === "bKash" || paymentMethod === "Nagad") &&
      walletNumber.trim().length < 10
    ) {
      setErrorMsg(
        `Please enter your ${paymentMethod} account or transaction reference number.`
      );
      return;
    }

    const orderSnapshot = {
      orderId: `SE-${Date.now().toString().slice(-6)}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      city: city.trim() || "Bangladesh",
      address: address.trim(),
      note: note.trim(),
      paymentMethod,
      walletNumber: walletNumber.trim(),
      items: items.map((entry, idx) => {
        const prod = getProductObj(entry);
        const qty = getQuantity(entry);
        const unitPrice = getUnitPrice(entry);
        return {
          id: prod.id ?? entry?.id ?? idx,
          title: prod.title || prod.name || "Product",
          qty,
          unitPrice,
          lineTotal: unitPrice * qty,
        };
      }),
      subtotal,
      deliveryFee,
      total: grandTotal,
      supportPhone: SUPPORT_PHONE,
    };

    setPlacedOrder(orderSnapshot);
    clearCartSafe();
  };

  // Order placed confirmation screen
  if (placedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                Order Confirmed
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                Thank you, {placedOrder.fullName}!
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Order ID:{" "}
                <strong className="text-slate-900">{placedOrder.orderId}</strong>{" "}
                has been placed with{" "}
                <strong className="text-indigo-600">
                  {placedOrder.paymentMethod}
                </strong>
                .
              </p>
            </div>
          </div>

          {/* Delivery & Payment Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-sm">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase text-slate-400">
                Delivery Details
              </p>
              <p className="font-bold text-slate-900">{placedOrder.fullName}</p>
              <p className="text-slate-600">{placedOrder.phone}</p>
              <p className="text-slate-600">
                {placedOrder.address}, {placedOrder.city}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase text-slate-400">
                Payment & Total
              </p>
              <p className="font-bold text-slate-900">
                Method: {placedOrder.paymentMethod}
              </p>
              {placedOrder.walletNumber && (
                <p className="text-slate-600">
                  Ref / Number: {placedOrder.walletNumber}
                </p>
              )}
              <p className="text-base font-extrabold text-indigo-600 pt-1">
                Total: {formatBDT(placedOrder.total)}
              </p>
            </div>
          </div>

          {/* Support Reference */}
          <div className="bg-indigo-50/80 border border-indigo-100 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2.5 text-slate-700">
              <Phone className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>
                Need help or order confirmation? Support reference:{" "}
                <strong className="text-slate-900">{SUPPORT_PHONE}</strong>
              </span>
            </div>
            <a
              href={`tel:${SUPPORT_PHONE}`}
              className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition shrink-0"
            >
              Call {SUPPORT_PHONE}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/products"
              className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-3 rounded-xl transition"
            >
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold px-5 py-3 rounded-xl transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Empty cart guard before checkout
  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Your cart is empty
        </h1>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          Add at least one product to your cart before proceeding to checkout.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-3 rounded-xl transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse Products</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            ShopEase Express Order
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
            Checkout
          </h1>
        </div>

        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:underline self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cart</span>
        </Link>
      </div>

      {/* Support Reference Strip */}
      <div className="bg-slate-900 text-white rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
          <span>
            Order Support & Direct Reference:{" "}
            <strong className="text-white">{SUPPORT_PHONE}</strong>
          </span>
        </div>
        <a
          href={`tel:${SUPPORT_PHONE}`}
          className="text-indigo-300 hover:text-white font-semibold underline self-start sm:self-auto"
        >
          Call Support ({SUPPORT_PHONE})
        </a>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
      >
        {/* Left: Customer Details & Payment Method */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer & Address Card */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <MapPin className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-slate-900">
                Delivery Information
              </h2>
            </div>

            {errorMsg && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium px-4 py-3 rounded-xl">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-indigo-500 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-indigo-500 transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="checkout-city"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  City / District
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Dhaka"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-indigo-500 transition"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Full Delivery Address *
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, road, block/area details"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-indigo-500 transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="checkout-note"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                Delivery Note (Optional)
              </label>
              <input
                id="checkout-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Any preferred delivery time or landmark"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:bg-white focus:border-indigo-500 transition"
              />
            </div>
          </section>

          {/* Payment Method Card */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <CreditCard className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-slate-900">
                Payment Method
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: "COD",
                  title: "Cash on Delivery",
                  subtitle: "Pay when order arrives",
                },
                {
                  id: "bKash",
                  title: "bKash",
                  subtitle: "Mobile wallet payment",
                },
                {
                  id: "Nagad",
                  title: "Nagad",
                  subtitle: "Mobile wallet payment",
                },
              ].map((option) => {
                const selected = paymentMethod === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPaymentMethod(option.id)}
                    className={`text-left p-4 rounded-2xl border transition cursor-pointer ${
                      selected
                        ? "border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600"
                        : "border-slate-200 bg-slate-50/50 hover:border-slate-300"
                    }`}
                  >
                    <div className="font-bold text-sm text-slate-900">
                      {option.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {option.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>

            {(paymentMethod === "bKash" || paymentMethod === "Nagad") && (
              <div className="pt-2 space-y-2 bg-slate-50 border border-slate-200/80 rounded-xl p-4">
                <label
                  htmlFor="wallet-ref"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                >
                  {paymentMethod} Sender Number or Transaction ID *
                </label>
                <input
                  id="wallet-ref"
                  type="text"
                  value={walletNumber}
                  onChange={(e) => setWalletNumber(e.target.value)}
                  placeholder={`Enter ${paymentMethod} number (e.g. 01XXXXXXXXX) or TrxID`}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-500 transition"
                />
                <p className="text-xs text-slate-500">
                  For payment verification or assistance, reference support:{" "}
                  <strong className="text-slate-800">{SUPPORT_PHONE}</strong>.
                </p>
              </div>
            )}
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5 sticky top-24">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
            Order Summary
          </h2>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {items.map((entry, idx) => {
              const prod = getProductObj(entry);
              const qty = getQuantity(entry);
              const unitPrice = getUnitPrice(entry);
              const title = prod.title || prod.name || "Product";
              return (
                <div
                  key={prod.id ?? entry?.id ?? idx}
                  className="flex items-start justify-between gap-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 truncate">
                      {title}
                    </p>
                    <p className="text-xs text-slate-500">
                      {qty} × {formatBDT(unitPrice)}
                    </p>
                  </div>
                  <span className="font-bold text-slate-900 shrink-0">
                    {formatBDT(unitPrice * qty)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-2.5 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal ({totalQuantity} items)</span>
              <span className="font-semibold text-slate-900">
                {formatBDT(subtotal)}
              </span>
            </div>

            <div className="flex justify-between text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-indigo-600" />
                Delivery Charge
              </span>
              {deliveryFee === 0 ? (
                <span className="font-semibold text-emerald-600">Free</span>
              ) : (
                <span className="font-semibold text-slate-900">
                  {formatBDT(deliveryFee)}
                </span>
              )}
            </div>

            <div className="border-t border-slate-200 pt-3 flex items-center justify-between text-base">
              <span className="font-bold text-slate-900">Total Payable</span>
              <span className="text-xl font-extrabold text-indigo-600">
                {formatBDT(grandTotal)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 px-6 rounded-xl text-sm transition cursor-pointer"
          >
            Place Order ({paymentMethod})
          </button>

          <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Support Reference: {SUPPORT_PHONE}</span>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}