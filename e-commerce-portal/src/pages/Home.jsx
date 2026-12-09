import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Plus, Loader2, AlertCircle, ChevronRight, Layers, Shirt, Sofa, Dumbbell, UtensilsCrossed, Watch } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import { useCart } from '../context/CartContext'; // Import Context

// Helper for icons
const getCategoryIcon = (catName) => {
  const lower = catName.toLowerCase();
  if (lower.includes('electronic') || lower.includes('tech')) return <Layers className="w-8 h-8" />;
  if (lower.includes('fashion') || lower.includes('apparel') || lower.includes('accessor')) return <Shirt className="w-8 h-8" />;
  if (lower.includes('home') || lower.includes('furniture')) return <Sofa className="w-8 h-8" />;
  if (lower.includes('fitness') || lower.includes('sport')) return <Dumbbell className="w-8 h-8" />;
  if (lower.includes('kitchen') || lower.includes('cookware')) return <UtensilsCrossed className="w-8 h-8" />;
  if (lower.includes('watch') || lower.includes('smart')) return <Watch className="w-8 h-8" />;
  return <Layers className="w-8 h-8" />;
};

export default function Home() {
  const { products, loadingProducts, error } = useCart(); // Get data from Context
  
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Derive categories from global products
  const categories = ['All', ...new Set(products.map((p) => p.category))];

  if (loadingProducts) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-indigo-600 mb-4" size={48} />
        <p className="text-slate-500 font-medium">Loading Store...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-10 bg-rose-50 border border-rose-200 rounded-xl p-6 text-center">
        <AlertCircle className="mx-auto text-rose-500 mb-3" size={40} />
        <h3 className="text-lg font-bold text-rose-800 mb-2">Error</h3>
        <p className="text-rose-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      
      {/* HERO SECTION */}
      <HeroSection />

      {/* CATEGORY GRID */}
      <div className="mb-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Browse by Category</h2>
            <p className="text-slate-500 mt-2">Select a category to explore our curated collections.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`group relative bg-white rounded-2xl p-6 border shadow-sm hover:shadow-xl transition-all duration-300 text-left overflow-hidden ${
                selectedCategory === cat ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-slate-200 hover:border-indigo-300'
              }`}
            >
               <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
               
               <div className="relative z-10 flex flex-col h-full">
                 <div className="mb-4 text-indigo-600 group-hover:text-indigo-700 transition-colors">
                   {getCategoryIcon(cat)}
                 </div>
                 
                 <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-indigo-700 transition-colors">
                   {cat}
                 </h3>
                 
                 <p className="text-slate-500 text-sm mb-4">
                   {products.filter(p => p.category === cat).length} Products
                 </p>

                 <div className="mt-auto flex items-center text-indigo-600 font-medium text-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                   Explore Collection <ChevronRight size={16} className="ml-1" />
                 </div>
               </div>
            </button>
          ))}
        </div>
      </div>

      {/* PRODUCT LIST FOR SELECTED CATEGORY (Optional: Show products below if category selected) */}
      {selectedCategory !== 'All' && (
         <div className="mt-8">
            <h3 className="text-2xl font-bold mb-4 text-slate-900">{selectedCategory} Items</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
               {products.filter(p => p.category === selectedCategory).map(product => (
                  <Link key={product.id} to={`/product/${product.id}`} className="block bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition">
                     <img src={product.image} alt={product.title} className="w-full h-48 object-cover"/>
                     <div className="p-4">
                        <h4 className="font-bold text-slate-900">{product.title}</h4>
                        <p className="text-indigo-600 font-bold mt-1">₹{product.price}</p>
                     </div>
                  </Link>
               ))}
            </div>
         </div>
      )}

    </div>
  );
}