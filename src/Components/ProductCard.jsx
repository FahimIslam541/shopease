import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 overflow-hidden flex flex-col">
      <Link to={`/products/${product.id}`} className="block h-48 bg-gray-100 p-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-contain hover:scale-105 transition duration-300"
        />
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">
          {product.category}
        </span>
        <Link
          to={`/products/${product.id}`}
          className="font-bold text-gray-900 hover:text-indigo-600 line-clamp-1 mb-1"
        >
          {product.title}
        </Link>
        <div className="flex items-center gap-1 text-sm text-amber-500 mb-3">
          <Star className="w-4 h-4 fill-amber-400" />
          <span className="text-gray-700 font-medium">{product.rating}</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
          <span className="text-lg font-extrabold text-gray-900">${product.price}</span>
          <Link
            to={`/products/${product.id}`}
            className="text-sm bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg font-semibold hover:bg-indigo-600 hover:text-white transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
