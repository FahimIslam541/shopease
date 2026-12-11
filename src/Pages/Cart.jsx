import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Truck,
  CreditCard,
} from 'lucide-react';
import { useCart } from '../Context/CartContext';

export default function Cart() {
  const { cart, updateQty, removeFromCart, clearCart, totalPrice, totalItems } = useCart();

  const [customerInfo, setCustomerInfo] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: 'Dhaka',
    paymentMethod: 'cod',
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // ২০০০ টাকার বেশি অর্ডারে ফ্রি শিপিং, নতুবা ৬০ টাকা ডেলিভারি চার্জ
  const shippingCost = totalPrice > 2000 || totalPrice === 0 ? 0 : 60;
  const grandTotal = totalPrice + shippingCost;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!customerInfo.fullName || !customerInfo.phone || !customerInfo.address) return;

    const orderSummary = {
      orderId: `SE-${Math.floor(100000 + Math.random() * 900000)}`,
      customer: customerInfo,
      items: [...cart],
      total: grandTotal,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };

    setConfirmedOrder(orderSummary);
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced && confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-md border border-gray-100 p-8 sm:p-10 text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <div className="space-y-2">
          <span className="bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            Order Confirmed
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900">
            Thank you for your order!
          </h1>
          <p className="text-gray-500">
            We&apos;ve received your order and will begin processing it shortly.
          </p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-6 text-left space-y-3 border border-gray-100 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Order ID:</span>
            <span className="font-bold text-indigo-600">#{confirmedOrder.orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Date:</span>
            <span className="font-semibold text-gray-900">{confirmedOrder.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Customer:</span>
            <span className="font-semibold text-gray-900">
              {confirmedOrder.customer.fullName} ({confirmedOrder.customer.phone})
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Delivery Address:</span>
            <span className="font-semibold text-gray-900 text-right max-w-xs">
              {confirmedOrder.customer.address}, {confirmedOrder.customer.city}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Payment Method:</span>
            <span className="font-semibold text-gray-900 uppercase">
              {confirmedOrder.customer.paymentMethod === 'cod'
                ? 'Cash on Delivery'
                : confirmedOrder.customer.paymentMethod}
            </span>
          </div>
          <div className="border-t border-gray-200 pt-3 flex justify-between text-base">
            <span className="font-bold text-gray-900">Total Paid / Payable:</span>
            <span className="font-extrabold text-indigo-600">
              ৳{confirmedOrder.total.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="pt-2">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto text-center py-16 bg-white rounded-3xl shadow-sm border border-gray-100 px-6">
        <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-indigo-600 mb-5">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">
          Looks like you haven&apos;t added any products to your cart yet.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-7 py-3 rounded-xl shadow-sm transition"
        >
          <ArrowLeft className="w-4 h-4" /> Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Shopping Cart &amp; Checkout</h1>
          <p className="text-gray-500 text-sm mt-1">
            You have <span className="font-bold text-indigo-600">{totalItems}</span> item(s) in your cart
          </p>
        </div>
        <button
          onClick={clearCart}
          className="self-start sm:self-auto text-sm text-red-600 hover:text-red-700 font-semibold hover:underline cursor-pointer"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-24 h-24 object-contain bg-slate-100 rounded-xl p-2 shrink-0"
              />

              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-indigo-600 uppercase">
                  {item.category}
                </span>
                <Link
                  to={`/products/${item.id}`}
                  className="block font-bold text-gray-900 text-lg hover:text-indigo-600 truncate"
                >
                  {item.title}
                </Link>
                <p className="text-sm text-gray-500 mt-0.5">
                  Unit Price: ৳{item.price.toLocaleString()}
                </p>
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-xl border border-gray-200">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-700 hover:bg-gray-100 shadow-sm transition cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-bold text-gray-900">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-700 hover:bg-gray-100 shadow-sm transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-gray-900 min-w-[80px] text-right">
                    ৳{(item.price * item.qty).toLocaleString()}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <h2 className="text-xl font-extrabold text-gray-900">Order Summary</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal ({totalItems} items)</span>
              <span className="font-bold text-gray-900">৳{totalPrice.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-indigo-600" /> Shipping Fee
              </span>
              <span className="font-bold text-gray-900">
                {shippingCost === 0 ? (
                  <span className="text-emerald-600">FREE</span>
                ) : (
                  `৳${shippingCost}`
                )}
              </span>
            </div>

            {totalPrice > 0 && totalPrice <= 2000 ? (
              <p className="text-xs text-indigo-600 bg-indigo-50 p-2.5 rounded-xl font-medium">
                আরও ৳{(2000 - totalPrice).toLocaleString()} টাকার কেনাকাটা করলে ফ্রি ডেলিভারি পাবেন!
              </p>
            ) : null}

            <div className="border-t border-gray-100 pt-3 flex justify-between text-base">
              <span className="font-bold text-gray-900">Grand Total</span>
              <span className="font-extrabold text-indigo-600 text-lg">
                ৳{grandTotal.toLocaleString()}
              </span>
            </div>
          </div>

          <form onSubmit={handlePlaceOrder} className="space-y-4 pt-2 border-t border-gray-100">
            <h3 className="font-bold text-gray-900 text-base">Delivery Information</h3>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Full Name *</label>
              <input
                type="text"
                name="fullName"
                required
                value={customerInfo.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                required
                value={customerInfo.phone}
                onChange={handleInputChange}
                placeholder="01XXXXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">City</label>
              <select
                name="city"
                value={customerInfo.city}
                onChange={handleInputChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500 bg-white"
              >
                <option value="Dhaka">Dhaka</option>
                <option value="Chattogram">Chattogram</option>
                <option value="Sylhet">Sylhet</option>
                <option value="Rajshahi">Rajshahi</option>
                <option value="Khulna">Khulna</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Full Address *</label>
              <textarea
                name="address"
                required
                rows="2"
                value={customerInfo.address}
                onChange={handleInputChange}
                placeholder="House, Road, Area..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Payment Method</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCustomerInfo((prev) => ({ ...prev, paymentMethod: 'cod' }))}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
                    customerInfo.paymentMethod === 'cod'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Truck className="w-4 h-4" /> Cash on Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setCustomerInfo((prev) => ({ ...prev, paymentMethod: 'bkash' }))}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
                    customerInfo.paymentMethod === 'bkash'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <CreditCard className="w-4 h-4" /> bKash / Nagad
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-md transition cursor-pointer"
            >
              Confirm Order (৳{grandTotal.toLocaleString()})
            </button>

            <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Safe &amp; Secure Checkout
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}