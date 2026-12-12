import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X, RotateCcw } from "lucide-react";
import { PRODUCTS_Data } from "../Data/products";
import ProductCard from "../Components/ProductCard";

export default function Products() {
  const products = Array.isArray(PRODUCTS_Data) ? PRODUCTS_Data : [];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Unique categories from PRODUCTS_Data
  const categories = useMemo(() => {
    const unique = [
      ...new Set(
        products
          .map((item) => item?.category)
          .filter((cat) => typeof cat === "string" && cat.trim() !== "")
      ),
    ];
    return ["All", ...unique];
  }, [products]);

  // Helper to read numeric price safely
  const getPrice = (item) => {
    const raw = item?.discountPrice ?? item?.price ?? 0;
    const num = Number(raw);
    return Number.isFinite(num) ? num : 0;
  };

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = products.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        String(item?.category || "").toLowerCase() ===
          selectedCategory.toLowerCase();

      if (!matchesCategory) return false;
      if (!q) return true;

      const name = String(item?.name || item?.title || "").toLowerCase();
      const category = String(item?.category || "").toLowerCase();
      const description = String(item?.description || "").toLowerCase();

      return name.includes(q) || category.includes(q) || description.includes(q);
    });

    if (sortBy === "price-asc") {
      return [...matched].sort((a, b) => getPrice(a) - getPrice(b));
    }

    if (sortBy === "price-desc") {
      return [...matched].sort((a, b) => getPrice(b) - getPrice(a));
    }

    return matched;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    sortBy !== "default";

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("default");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            ShopEase Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            All Products
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Search by keyword, filter by category, or sort by price in BDT (৳).
          </p>
        </div>

        <p className="text-sm font-medium text-slate-600 bg-white border border-slate-200 px-4 py-2 rounded-xl self-start md:self-auto">
          Showing{" "}
          <span className="font-bold text-slate-900">
            {filteredProducts.length}
          </span>{" "}
          of <span className="font-bold text-slate-900">{products.length}</span>{" "}
          products
        </p>
      </div>

      {/* Filter, Search & Sort Controls */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full lg:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products or categories..."
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="text-slate-400 hover:text-slate-600 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort & Reset */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-slate-500 shrink-0" />
              <label htmlFor="price-sort" className="text-sm font-medium text-slate-700">
                Sort:
              </label>
              <select
                id="price-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-300 text-slate-800 text-sm rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3.5 py-2.5 rounded-xl transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1">
          {categories.map((category) => {
            const isActive =
              selectedCategory.toLowerCase() === category.toLowerCase();
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
          <h2 className="text-xl font-bold text-slate-900">
            No matching products found
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Try searching with another keyword, switching the category filter, or resetting all filters.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-2 inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
}