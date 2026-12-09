import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft, CreditCard, ShoppingBag, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  // Get all necessary functions and state from Context
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    clearCart, 
    totalPrice, 
    totalItems 
  } = useCart();
  
  const navigate = useNavigate();

  // Empty State
  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="bg-slate-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={40} className="text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your Cart is Empty</h2>
        <p className="text-slate-500 mb-8">Looks like you haven't added anything yet.</p>
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-500 transition shadow-md"
        >
          <ArrowLeft size={18} /> Continue Shopping
        </Link>
      </div>
    );
  }

  const handleCheckout = () => {
    alert("Proceeding to Checkout...\n(This is a demo simulation)");
    clearCart();
    navigate("/"); 
  };

  // Handler for Increasing Quantity
  const handleIncrease = (id, currentQty) => {
    updateQuantity(id, currentQty + 1);
  };

  // Handler for Decreasing Quantity
  const handleDecrease = (id, currentQty) => {
    // If reducing below 1, we remove the item completely
    if (currentQty <= 1) {
      removeFromCart(id);
    } else {
      updateQuantity(id, currentQty - 1);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Shopping Cart ({totalItems} Items)</h1>
        <button 
          onClick={clearCart}
          className="text-rose-600 hover:text-rose-700 font-medium text-sm flex items-center gap-1 transition"
        >
          <Trash2 size={16} /> Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: List of Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-4 items-start sm:items-center group hover:border-indigo-300 transition relative">
              
              {/* Image */}
              <div className="w-full sm:w-24 h-32 sm:h-24 bg-slate-100 rounded-lg overflow-hidden shrink-0">
                <img 
                  src={item.image || "https://via.placeholder.com/100"} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Details */}
              <div className="flex-grow">
                <h3 className="font-bold text-slate-900 line-clamp-1">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.category}</p>
                <div className="mt-2 text-indigo-600 font-bold text-lg">
                  ₹{(item.price * item.quantity).toFixed(2)}
                  <span className="text-xs text-slate-400 ml-2 font-normal">(₹{item.price.toFixed(2)} each)</span>
                </div>
              </div>

              {/* Quantity Controls (+/-) */}
              <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-1 self-end sm:self-center">
                <button 
                  type="button"
                  onClick={() => handleDecrease(item.id, item.quantity)}
                  className="p-2 hover:bg-slate-200 rounded-lg transition text-slate-600 active:scale-95"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                
                <span className="w-8 text-center font-bold text-slate-900 select-none">
                  {item.quantity}
                </span>
                
                <button 
                  type="button"
                  onClick={() => handleIncrease(item.id, item.quantity)}
                  className="p-2 hover:bg-slate-200 rounded-lg transition text-slate-600 active:scale-95"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Remove Button (Visible on hover or always on mobile) */}
              <button 
                onClick={() => removeFromCart(item.id)}
                className="absolute top-2 right-2 sm:static sm:ml-2 p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                title="Remove Item"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* RIGHT COLUMN: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 sticky top-24">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6 pb-6 border-b border-slate-100">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="text-emerald-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-slate-900 font-bold text-lg pt-2">
                <span>Total</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold hover:bg-indigo-500 transition shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2"
            >
              <CreditCard size={20} /> Proceed to Checkout
            </button>
            
            <Link 
              to="/products" 
              className="block text-center mt-4 text-slate-500 hover:text-indigo-600 text-sm font-medium transition"
            >
              ← Back to Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}