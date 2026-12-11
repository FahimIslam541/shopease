import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "../Context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart = () => {} } = useCart() || {};

  if (!product) return null;

  const productTitle = product.title || product.name || "Product";
  const productPrice = Number(product.price || 0);
  const productRating = product.rating || 4.5;
  const productImage =
    product.thumbnail ||
    product.image ||
    (Array.isArray(product.images) ? product.images[0] : "") ||
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80";

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 shadow-sm hover:shadow-md overflow-hidden flex flex-col justify-between transition-all duration-200">
      <div>
        <Link
          to={`/products/${product.id}`}
          className="relative block aspect-[4/3] overflow-hidden bg-slate-100"
        >
          <img
            src={productImage}
            alt={productTitle}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.category && (
            <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-xs font-medium px-2.5 py-1 rounded-full capitalize">
              {product.category}
            </span>
          )}
        </Link>

        <div className="p-4">
          <div className="flex items-center justify-between gap-2 mb-1.5">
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
            <p className="text-xs text-slate-500 line-clamp-2">
              {product.description}
            </p>
          )}
        </div>
      </div>

      <div className="px-4 pb-4 pt-2 flex items-center justify-between gap-2 border-t border-slate-100">
        <div className="text-lg font-bold text-slate-900">
          ৳{productPrice.toLocaleString("en-BD")}
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl transition cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Add</span>
        </button>
      </div>
    </div>
  );
}