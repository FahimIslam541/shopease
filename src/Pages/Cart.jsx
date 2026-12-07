import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, totalPrice } = useCart();
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setOrderSuccess(true);
  };

  if (orderSuccess) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-3xl font-bold text-green-600 mb-3">Order Placed Successfully!</h2>
        <p className="text-gray-600 mb-6">Thank you for shopping with ShopEase.</p>
        <Link to="/products" className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-16">
        <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
        <Link to="/products" className="text-indigo-600 font-semibold hover:underline">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center justify-between gap-4">
              <img src={item.thumbnail} alt={item.title} className="w-20 h-20 object-cover rounded-lg bg-gray-100" />
              <div className="flex-grow">
                <h3 className="font-bold text-gray-900">{item.title}</h3>
                <p className="text-indigo-600 font-semibold">${item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQty(item.id, -1)} className="p-1 bg-gray-100 rounded hover:bg-gray-200">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold px-2">{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} className="p-1 bg-gray-100 rounded hover:bg-gray-200">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 p-2">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm h-fit">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="flex justify-between text-gray-600 mb-2">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600 mb-4 pb-4 border-b">
            <span>Shipping</span>
            <span className="text-green-600 font-medium">Free</span>
          </div>
          <div className="flex justify-between text-xl font-extrabold mb-6">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button
            onClick={handleCheckout}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition cursor-pointer"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
