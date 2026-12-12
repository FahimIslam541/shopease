import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Check,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import ProductCard from "../Components/ProductCard";

export default function ProductDetails() {
  const { id } = useParams();
  const { products = [] } = useProducts() || {};
  const { addToCart = () => {} } = useCart() || {};

  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
    setAdded(false);
  }, [id]);

  const product = products.find((p) => String(p.id) === String(id));

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Product not found!</h1>
        <p className="text-sm text-slate-500">
          The product you are looking for may have been removed or unavailable.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </Link>
      </div>
    );
  }

  const currentPrice = Number(product.price || 0);
  const originalPrice =
    product.originalPrice !== undefined && product.originalPrice !== null
      ? Number(product.originalPrice)
      : null;

  const hasDiscount =
    originalPrice !== null &&
    Number.isFinite(originalPrice) &&
    originalPrice > currentPrice &&
    currentPrice > 0;

  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
    : null;

  const relatedProducts = products
    .filter(
      (p) =>
        String(p.id) !== String(product.id) &&
        p.category &&
        product.category &&
        String(p.category).toLowerCase() === String(product.category).toLowerCase()
    )
    .slice(0, 4);

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAdd = () => {
    for (let i = 0; i < quantity; i += 1) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-14">
      <div>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-indigo-600 font-medium mb-6 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-center">
          <div className="bg-slate-100 rounded-2xl p-6 sm:p-8 flex justify-center items-center relative min-h-[280px] sm:min-h-[360px]">
            <img
              src={product.thumbnail || product.image}
              alt={product.title}
              className="max-h-80 w-auto object-contain rounded-lg"
            />
            {hasDiscount && (
              <span className="absolute top-4 right-4 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                -{discountPercent}% OFF
              </span>
            )}
          </div>

          <div className="space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
              {product.category}
            </span>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {product.title}
            </h1>

            <div className="flex items-center gap-1.5 text-amber-500">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <span className="text-slate-700 font-semibold text-sm">
                {product.rating || 4.5} / 5.0
              </span>
            </div>

            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {product.description}
            </p>

            {/* Price Block */}
            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-3xl font-extrabold text-slate-900">
                ৳{currentPrice.toLocaleString("en-BD")}
              </span>
              {hasDiscount && (
                <span className="text-lg font-medium text-slate-400 line-through">
                  ৳{originalPrice.toLocaleString("en-BD")}
                </span>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
              <div className="inline-flex items-center justify-between sm:justify-start border border-slate-300 rounded-xl bg-slate-50 px-2 py-1.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleDecrease}
                  aria-label="Decrease quantity"
                  className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-200 transition cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={handleIncrease}
                  aria-label="Increase quantity"
                  className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-200 transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`w-full sm:flex-1 inline-flex items-center justify-center gap-2 text-white px-8 py-3.5 rounded-xl font-semibold transition cursor-pointer ${
                  added
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

            {/* Delivery & Payment Note */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Free shipping over ৳2,000</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>COD, bKash & Nagad supported</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Related Products
            </h2>
            <Link
              to="/products"
              className="text-sm font-semibold text-indigo-600 hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}