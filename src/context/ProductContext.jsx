import { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS_DATA } from '../data/products';

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('shopease_products');
    if (savedProducts) {
      const parsed = JSON.parse(savedProducts);
      // যদি পুরনো ৩টি ডেমো প্রোডাক্ট সেভ থাকে, তবে স্বয়ংক্রিয়ভাবে আসল সব প্রোডাক্ট লোড করবে
      if (parsed.length <= 3 && PRODUCTS_DATA.length > 3) {
        return PRODUCTS_DATA;
      }
      return parsed;
    }
    return PRODUCTS_DATA;
  });

  useEffect(() => {
    localStorage.setItem('shopease_products', JSON.stringify(products));
  }, [products]);

  const addProduct = (newProductData) => {
    const newProduct = {
      id: Date.now(),
      title: newProductData.title,
      price: parseFloat(newProductData.price),
      category: newProductData.category,
      thumbnail:
        newProductData.thumbnail.trim() ||
        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80',
      description: newProductData.description || 'No description provided.',
      rating: 4.5,
      stock: 20,
    };

    setProducts((prev) => [newProduct, ...prev]);
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const resetProducts = () => {
    setProducts(PRODUCTS_DATA);
    localStorage.setItem('shopease_products', JSON.stringify(PRODUCTS_DATA));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, deleteProduct, resetProducts }}>
      {children}
    </ProductContext.Provider>
  );
}

export const useProducts = () => useContext(ProductContext);