import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { ShieldCheck, Users, Package, LogOut, PlusCircle, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const { products, addProduct, deleteProduct } = useProducts();

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: 'Electronics',
    thumbnail: '',
    description: '',
  });
  const [successMsg, setSuccessMsg] = useState('');

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  const allUsers = JSON.parse(localStorage.getItem('shopease_users')) || [];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price) return;

    addProduct(formData);
    setFormData({
      title: '',
      price: '',
      category: 'Electronics',
      thumbnail: '',
      description: '',
    });

    setSuccessMsg('নতুন প্রোডাক্ট সফলভাবে যোগ করা হয়েছে!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-indigo-600 text-white p-8 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="bg-indigo-500 text-xs font-bold uppercase px-3 py-1 rounded-full">
            Admin Panel
          </span>
          <h1 className="text-3xl font-extrabold mt-2">Welcome, {user.name}</h1>
          <p className="text-indigo-100 text-sm mt-1">Admin ID: {user.id}</p>
        </div>
        <button
          onClick={logout}
          className="bg-white text-indigo-600 hover:bg-indigo-50 font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm cursor-pointer"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Products</p>
            <h3 className="text-2xl font-extrabold text-gray-900">{products.length}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Registered Users</p>
            <h3 className="text-2xl font-extrabold text-gray-900">{allUsers.length}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active Role</p>
            <h3 className="text-2xl font-extrabold text-purple-600 uppercase">{user.role}</h3>
          </div>
        </div>
      </div>

      {/* Add New Product Form & Product Management List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left: Add Product Form */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-5">
          <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-indigo-600" /> Add New Product
          </h2>

          {successMsg && (
            <div className="bg-emerald-50 text-emerald-700 text-xs font-bold p-3 rounded-xl border border-emerald-100">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleAddProduct} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Product Name *</label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Gaming Mouse"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Price (৳) *</label>
                <input
                  type="number"
                  step="1"
                  name="price"
                  required
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="1500"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500 bg-white"
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Gadgets">Gadgets</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Image URL (Optional)
              </label>
              <input
                type="url"
                name="thumbnail"
                value={formData.thumbnail}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
              <textarea
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write short product details..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-sm transition cursor-pointer"
            >
              Add Product
            </button>
          </form>
        </div>

        {/* Right: Manage Products Table */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="text-xl font-extrabold text-gray-900 mb-4">
            Manage Products ({products.length})
          </h2>

          {products.length === 0 ? (
            <p className="text-gray-500 text-sm py-8 text-center">
              কোনো প্রোডাক্ট নেই। বাম পাশের ফর্ম থেকে নতুন প্রোডাক্ট যোগ করুন।
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-500">
                    <th className="py-3 px-3">Product</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">Price</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((item) => (
                    <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="py-3 px-3 flex items-center gap-3">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="w-11 h-11 rounded-lg object-cover bg-gray-100 shrink-0"
                        />
                        <span className="font-bold text-gray-900 line-clamp-1">{item.title}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full">
                          {item.category}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-extrabold text-gray-900">
                        ৳{Number(item.price).toLocaleString()}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          onClick={() => deleteProduct(item.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition cursor-pointer"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}