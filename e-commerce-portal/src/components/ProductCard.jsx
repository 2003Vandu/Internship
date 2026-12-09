import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Eye, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [localQty, setLocalQty] = useState(1);

  if (!product) return null;

  // CRITICAL: Use currentStock (dynamic) instead of stock (static DB)
  const availableStock = Number(product.currentStock ?? product.stock ?? 0);
  const isOutOfStock = availableStock <= 0;
  
  const displayTitle = product.title || product.name || "Unknown Product";
  const safePrice = Number(product.price || 0);
  const ratingValue = Number(product.rating || 0);
  const category = product.category || "General";

  const isValidImageUrl = product.image && product.image.startsWith('http');
  const imageUrl = isValidImageUrl 
    ? product.image 
    : `https://placehold.co/400x300/e2e8f0/64748b?text=${encodeURIComponent(displayTitle.substring(0, 15))}`;

  const handleIncrement = (e) => {
    e.preventDefault();
    if (localQty < availableStock) setLocalQty(prev => prev + 1);
  };

  const handleDecrement = (e) => {
    e.preventDefault();
    if (localQty > 1) setLocalQty(prev => prev - 1);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (availableStock > 0) {
      addToCart(product, localQty);
      setLocalQty(1);
    }
  };

  return (
    <div className="block bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/80 overflow-hidden flex flex-col group h-full min-h-[420px]">
      
      {/* Image Container */}
      <div className="relative h-56 w-full bg-slate-100 overflow-hidden shrink-0">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
           <img
            src={imageUrl}
            alt={displayTitle}
            className={`w-full h-full object-cover transition duration-500 ${isOutOfStock ? 'grayscale opacity-60' : 'group-hover:scale-105'}`}
            onError={(e) => { e.target.src = "https://placehold.co/400x300/e2e8f0/64748b?text=No+Image"; }}
          />
        </Link>
        
        <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-lg z-10">
          {category}
        </span>

        {!isOutOfStock && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg flex items-center space-x-1 shadow-sm z-10">
            <Star size={14} className="text-amber-500 fill-amber-500" />
            <span className="text-xs font-bold text-slate-800">{ratingValue}</span>
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-20">
             <span className="bg-rose-600 text-white px-4 py-1.5 rounded-lg font-bold uppercase text-sm tracking-wider shadow-lg transform -rotate-6">
               Sold Out
             </span>
          </div>
        )}
      </div>

      {/* Product Body */}
      <div className="p-5 flex flex-col flex-grow">
        <Link to={`/product/${product.id}`} className="no-underline text-inherit">
          <h3 className={`text-lg font-bold mb-1.5 line-clamp-1 transition-colors ${isOutOfStock ? 'text-slate-400' : 'text-slate-900 group-hover:text-indigo-600'}`}>
            {displayTitle}
          </h3>
        </Link>
        
        <p className={`text-sm mb-4 line-clamp-2 flex-grow ${isOutOfStock ? 'text-slate-300' : 'text-slate-600 opacity-80'}`}>
          {product.description || "High quality product."}
        </p>

        <div className="mt-auto pt-4 border-t border-slate-100 space-y-3">
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 block font-medium">Price</span>
              <span className={`text-xl font-black ${isOutOfStock ? 'text-slate-400 line-through decoration-rose-500/50' : 'text-slate-900'}`}>
                ₹{safePrice.toFixed(2)}
              </span>
            </div>
            
            {/* Quantity Selector - Hidden if out of stock */}
            {!isOutOfStock && (
              <div className="flex items-center bg-slate-100 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={handleDecrement}
                  disabled={localQty <= 1}
                  className="p-1.5 hover:bg-slate-200 rounded-l-lg transition text-slate-600 disabled:opacity-50"
                >
                  <Minus size={14} />
                </button>
                
                <span className="w-8 text-center text-sm font-bold text-slate-900 select-none">
                  {localQty}
                </span>
                
                <button
                  type="button"
                  onClick={handleIncrement}
                  disabled={localQty >= availableStock}
                  className="p-1.5 hover:bg-slate-200 rounded-r-lg transition text-slate-600 disabled:opacity-50"
                >
                  <Plus size={14} />
                </button>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
             <Link 
              to={`/product/${product.id}`} 
              className="flex-1 flex items-center justify-center space-x-1 py-2.5 rounded-xl text-sm font-medium border border-slate-300 text-slate-700 hover:bg-slate-50 transition"
            >
              <Eye size={16} />
              <span>Details</span>
            </Link>

            <button 
              type="button"
              disabled={isOutOfStock}
              onClick={handleAddToCart}
              className={`flex-[2] flex items-center justify-center space-x-2 py-2.5 rounded-xl text-sm font-medium transition ${
                 !isOutOfStock 
                 ? 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-md shadow-indigo-500/20 active:scale-95' 
                 : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-200'
              }`}
            >
              <ShoppingBag size={16} />
              <span>{!isOutOfStock ? 'Add to Cart' : 'Unavailable'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;