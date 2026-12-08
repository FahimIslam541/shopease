import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col">
      <Link to={`/products/${product.id}`} className="relative block h-52 bg-slate-100 p-4 overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-indigo-600 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
          {product.category}
        </span>
      </Link>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1 text-sm text-amber-500">
            <Star className="w-4 h-4 fill-amber-400" />
            <span className="text-gray-700 font-semibold">{product.rating}</span>
          </div>
          <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded">
            In Stock
          </span>
        </div>

        <Link
          to={`/products/${product.id}`}
          className="font-bold text-gray-900 text-lg hover:text-indigo-600 line-clamp-1 mb-1 transition"
        >
          {product.title}
        </Link>

        <p className="text-sm text-gray-500 line-clamp-2 mb-4">
          {product.description}
        </p>

        <div className="mt-auto pt-3 border-t border-gray-100 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">Price</span>
            <span className="text-xl font-extrabold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => addToCart(product)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 text-sm bg-indigo-600 text-white px-3 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 active:scale-95 shadow-sm transition cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
            <Link
              to={`/products/${product.id}`}
              className="inline-flex items-center justify-center p-2.5 text-gray-600 bg-gray-100 hover:bg-gray-200 hover:text-indigo-600 rounded-xl transition"
              title="View Details"
            >
              <Eye className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
