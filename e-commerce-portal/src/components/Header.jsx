import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, ShieldAlert, Home, Package, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext'; // ✅ Import your existing Auth Hook

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems } = useCart();
  
  // ✅ Get user and logout from your existing Context
  const { user, logout } = useAuth(); 
  
  // Helper to check if current route is active
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout(); // Calls your existing logout function
    navigate('/'); // Redirect to home after logging out
  };

  return (
    <header className="bg-slate-900 text-white shadow-xl sticky top-0 z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="bg-indigo-600 p-2 rounded-lg text-white group-hover:bg-indigo-500 transition">
            <Package size={22} />
          </div>
          <span className="text-xl font-bold tracking-wide bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            ShopManager
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-6 items-center">
          
          <Link to="/" className={`flex items-center space-x-1.5 font-medium transition ${isActive('/') ? 'text-indigo-400' : 'text-slate-300 hover:text-white'}`}>
            <Home size={18} />
            <span>Home</span>
          </Link>

          <Link to="/products" className={`font-medium transition ${isActive('/products') ? 'text-indigo-400' : 'text-slate-300 hover:text-white'}`}>
            Products
          </Link>

          {/* ✅ ADMIN BUTTON: Only visible if user exists (Logged In) */}
          {user && (
            <Link 
              to="/admin/dashboard" 
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl font-medium transition shadow-md ${
                isActive('/admin/dashboard') 
                  ? 'bg-indigo-500 text-white' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-500/20'
              }`}
            >
              <ShieldAlert size={16} />
              <span>Admin Panel</span>
            </Link>
          )}

          {/* CART ICON */}
          <Link to="/cart" className="relative cursor-pointer bg-slate-800 p-2.5 rounded-xl border border-slate-700 hover:border-slate-600 transition group">
            <ShoppingCart size={20} className="text-slate-200 group-hover:text-white transition" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm animate-pulse">
                {totalItems}
              </span>
            )}
          </Link>

          {/* ✅ LOGIN / LOGOUT BUTTON */}
          {user ? (
            // If Logged In: Show Username & Logout Button
            <div className="flex items-center gap-3">
               <div className="flex items-center gap-2 text-slate-300">
                 <UserIcon size={18} />
                 <span className="text-sm font-medium hidden lg:block">{user.name}</span>
               </div>
               <button 
                 onClick={handleLogout}
                 className="flex items-center space-x-1.5 text-slate-300 hover:text-rose-400 font-medium transition px-3 py-2 rounded-lg hover:bg-slate-800 border border-transparent hover:border-slate-700"
                 title="Logout"
               >
                 <LogOut size={18} />
                 <span className="hidden lg:inline">Logout</span>
               </button>
            </div>
          ) : (
            // If Not Logged In: Show Login Link
            <Link 
              to="/login" 
              className="flex items-center space-x-1.5 text-slate-300 hover:text-white font-medium transition"
            >
              <LogIn size={18} />
              <span>Login</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}