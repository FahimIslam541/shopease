import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';
import { useProducts } from '../Context/ProductContext';
import { useCart } from '../Context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <div className="text-center py-12 text-xl font-bold">Product not found!</div>;
  }

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div>
      <Link to="/products" className="inline-flex items-center gap-2 text-indigo-600 font-medium mb-6 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="bg-gray-100 rounded-xl p-6 flex justify-center">
          <img src={product.thumbnail} alt={product.title} className="max-h-80 object-contain rounded-lg" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            {product.category}
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 mt-3 mb-2">{product.title}</h1>
          <div className="flex items-center gap-1 text-amber-500 mb-4">
            <Star className="w-5 h-5 fill-amber-400" />
            <span className="text-gray-700 font-semibold">{product.rating || 4.5} / 5.0</span>
          </div>
          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
          <div className="text-3xl font-extrabold text-gray-900 mb-6">৳{product.price.toLocaleString()}</div>

          <button
            onClick={handleAdd}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition cursor-pointer"
          >
            {added ? <><Check className="w-5 h-5" /> Added to Cart!</> : <><ShoppingCart className="w-5 h-5" /> Add to Cart</>}
          </button>
        </div>
      </div>
    </div>
  );
}