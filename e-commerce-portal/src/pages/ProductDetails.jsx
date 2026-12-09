import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Star, Edit, Loader2, AlertCircle, Plus, Minus } from 'lucide-react';

// 1. IMPORT AUTH HOOK
import { useAuth } from '../context/AuthContext'; 

// Import service for fetching data
import { getProductById } from '../services/productService'; 
import { useCart } from '../context/CartContext'; // Keep this for Add to Cart functionality

export default function ProductDetails() {
  const { id } = useParams(); 
  const navigate = useNavigate(); 
  
  // 2. GET USER STATE FROM AUTH CONTEXT
  const { user } = useAuth(); 
  
  // Get addToCart from Cart Context
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Local state for quantity selection on details page
  const [quantity, setQuantity] = useState(1);

  // FETCH DATA WHEN COMPONENT MOUNTS OR ID CHANGES
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        if (err.response?.status === 404) {
          setError("Product not found.");
        } else {
          setError("Failed to load product details. Please check if the server is running.");
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  // --- RENDER STATES ---

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-indigo-600 mb-4" size={48} />
        <p className="text-slate-500 font-medium">Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-md mx-auto mt-10 bg-rose-50 border border-rose-200 rounded-xl p-6 text-center">
        <AlertCircle className="mx-auto text-rose-500 mb-3" size={40} />
        <h3 className="text-lg font-bold text-rose-800 mb-2">Error</h3>
        <p className="text-rose-600 mb-4">{error || "Product could not be loaded."}</p>
        <Link 
          to="/products" 
          className="inline-block bg-rose-600 text-white px-4 py-2 rounded-lg hover:bg-rose-700 transition"
        >
          Back to Catalog
        </Link>
      </div>
    );
  }

  // Map fields for New JSON Structure (title, stock)
  const safePrice = Number(product.price || 0);
  const currentStock = Number(product.stock || 0);
  const ratingValue = Number(product.rating || 0);
  const isOutOfStock = currentStock <= 0;

  // 3. HANDLE ADD TO CART LOGIC
  const handleAddToCart = () => {
    if (isOutOfStock) return;

    // Call the global context function
    addToCart(product, quantity);
    
    alert(`Added ${quantity} x "${product.title}" to Cart!`);
    
    // Optional: Reset quantity after adding
    setQuantity(1);
  };

  const handleIncrement = () => {
    if (quantity < currentStock) setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      {/* Back Navigation */}
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 mb-6 transition group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
        Back to Products
      </button>

      <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Image Side */}
        <div className="h-96 md:h-auto relative bg-slate-100">
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/600x400?text=Image+Not+Found";
            }}
          />
          <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm">
            {product.category}
          </div>
          
          {/* Stock Badges */}
          {currentStock <= 5 && currentStock > 0 && (
             <div className="absolute bottom-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-lg text-xs font-bold shadow-sm">
               Low Stock! ({currentStock})
             </div>
          )}
          {isOutOfStock && (
             <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="bg-rose-600 text-white px-4 py-2 rounded-lg font-bold uppercase tracking-wide">Sold Out</span>
             </div>
          )}
        </div>

        {/* Info Side */}
        <div className="p-8 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-3xl font-bold text-slate-900 leading-tight pr-4">
              {product.title}
            </h1>
            
            {/* ✅ CONDITIONAL EDIT BUTTON: Only shows if 'user' exists (Admin Logged In) */}
            {user && (
              <Link 
                to={`/edit-product/${product.id}`} 
                className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition text-slate-600 shrink-0" 
                title="Edit Product"
              >
                <Edit size={18} />
              </Link>
            )}
          </div>

          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={16} 
                  fill={i < Math.round(ratingValue) ? "currentColor" : "none"} 
                  stroke="currentColor" 
                />
              ))}
            </div>
            <span className="text-sm text-slate-500 font-medium">({ratingValue}) Reviews</span>
          </div>

          <p className="text-slate-600 text-lg leading-relaxed mb-8">
            {product.description || "No description available for this product."}
          </p>

          <div className="mt-auto pt-6 border-t border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="block text-sm text-slate-500 font-medium">Price</span>
                <span className="text-4xl font-black text-slate-900">₹{safePrice.toFixed(2)}</span>
              </div>
              <div className="text-right">
                 <span className="block text-sm text-slate-500 font-medium">Availability</span>
                 <span className={`text-lg font-bold ${
                   currentStock > 10 ? 'text-emerald-600' : 
                   currentStock > 0 ? 'text-amber-600' : 
                   'text-rose-600'
                 }`}>
                   {currentStock > 0 ? `${currentStock} In Stock` : 'Out of Stock'}
                 </span>
              </div>
            </div>

            {/* Quantity Selector & Add Button Group */}
            {!isOutOfStock ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-200">
                  <span className="text-sm font-medium text-slate-600 ml-2">Quantity:</span>
                  <div className="flex items-center gap-3">
                    <button 
                      type="button"
                      onClick={handleDecrement}
                      disabled={quantity <= 1}
                      className="p-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-50 transition"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                    <button 
                      type="button"
                      onClick={handleIncrement}
                      disabled={quantity >= currentStock}
                      className="p-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-50 transition"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <button 
                  onClick={handleAddToCart}
                  className="w-full py-4 rounded-xl font-bold text-lg shadow-lg transition transform hover:-translate-y-1 flex items-center justify-center gap-2 bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-500/30"
                >
                  <ShoppingBag size={20} />
                  Add to Cart
                </button>
              </div>
            ) : (
              <button 
                disabled
                className="w-full py-4 rounded-xl font-bold text-lg bg-slate-200 text-slate-400 cursor-not-allowed flex items-center justify-center gap-2"
              >
                <ShoppingBag size={20} />
                Unavailable
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}