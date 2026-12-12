import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart, Check } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart = () => {} } = useCart() || {};
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const productTitle = product.title || product.name || "Product";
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

  const productRating = product.rating || 4.5;
  const productImage =
    product.thumbnail ||
    product.image ||
    (Array.isArray(product.images) ? product.images[0] : "") ||
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80";

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 1100);
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 shadow-sm hover:shadow-lg hover:-translate-y-0.5 overflow-hidden flex flex-col justify-between transition-all duration-200">
      <div>
        <Link
          to={`/products/${product.id}`}
          className="relative block aspect-[4/3] overflow-hidden bg-slate-100"
        >
          <img
            src={productImage}
            alt={productTitle}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {product.category && (
            <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-xs font-medium px-2.5 py-1 rounded-full capitalize">
              {product.category}
            </span>
          )}

          {hasDiscount && (
            <span className="absolute top-3 right-3 bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-xs">
              -{discountPercent}% OFF
            </span>
          )}
        </Link>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <Link
              to={`/products/${product.id}`}
              className="font-semibold text-slate-900 hover:text-indigo-600 transition line-clamp-1"
            >
              {productTitle}
            </Link>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {productRating}
            </span>
          </div>

          {product.description && (
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          )}
        </div>
      </div>

      <div className="px-4 pb-4 pt-3 flex items-center justify-between gap-2 border-t border-slate-100">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-lg font-bold text-slate-900">
            ৳{currentPrice.toLocaleString("en-BD")}
          </span>
          {hasDiscount && (
            <span className="text-xs sm:text-sm font-medium text-slate-400 line-through">
              ৳{originalPrice.toLocaleString("en-BD")}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl transition shrink-0 cursor-pointer ${
            added
              ? "bg-emerald-600 text-white"
              : "bg-indigo-600 hover:bg-indigo-700 text-white"
          }`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              <span>Add</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}