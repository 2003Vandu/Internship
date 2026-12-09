import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, Plus, Loader2, AlertCircle } from 'lucide-react';
import ProductList from '../components/ProductList';
import { useCart } from '../context/CartContext'; // Import Context

export default function Products() {
  const { products, loadingProducts, error } = useCart(); // Get data from Context
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [searchTerm, setSearchTerm] = useState('');
  const initialCategory = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  // Sync state when URL changes
  useEffect(() => {
    const urlCategory = searchParams.get('category');
    if (urlCategory && urlCategory !== selectedCategory) {
      setSelectedCategory(urlCategory);
    }
  }, [searchParams]);

  const handleSearchChange = (e) => setSearchTerm(e.target.value);
  
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearchParams(category === 'All' ? {} : { category });
  };

  // Derived State
  const categories = ['All', ...new Set(products.map((p) => p.category))];
  
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loadingProducts) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-indigo-600 mb-4" size={48} />
        <p className="text-slate-500 font-medium">Loading catalog...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-10 bg-rose-50 border border-rose-200 rounded-xl p-6 text-center">
        <AlertCircle className="mx-auto text-rose-500 mb-3" size={40} />
        <h3 className="text-lg font-bold text-rose-800 mb-2">Error</h3>
        <p className="text-rose-600 mb-4">{error}</p>
        <button onClick={() => window.location.reload()} className="bg-rose-600 text-white px-4 py-2 rounded-lg">Retry</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Our Products</h1>
          <p className="text-slate-500 mt-1">
            {selectedCategory === 'All' ? "Browse all available products." : `Showing results for ${selectedCategory}`}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 flex-wrap w-full md:w-auto">
          <Filter size={18} className="text-slate-400" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-3 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-900">Product Catalog</h2>
        <span className="text-sm text-slate-500 font-medium">Showing {filteredProducts.length} products</span>
      </div>

      <ProductList products={filteredProducts} />
    </div>
  );
}