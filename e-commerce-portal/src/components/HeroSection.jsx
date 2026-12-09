import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Star, Truck, ShieldCheck, Sparkles } from 'lucide-react';

export default function HeroSection() {
  // Mock data for the visual preview cards in the hero
  const previewProducts = [
    {
      id: 1,
      title: "Wireless Headphones",
      price: "₹149", // Updated to INR
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=200&q=80",
      rating: 4.8,
      offset: "translate-y-4 rotate-[-3deg]"
    },
    {
      id: 2,
      title: "Smart Watch Pro",
      price: "₹299", // Updated to INR
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=200&q=80",
      rating: 4.9,
      offset: "-translate-y-2 rotate-[2deg] z-10 scale-110 shadow-xl" // Center one is bigger/higher
    },
    {
      id: 3,
      title: "Leather Backpack",
      price: "₹89", // Updated to INR
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=200&q=80",
      rating: 4.7,
      offset: "translate-y-6 rotate-[4deg]"
    }
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-blue-300 to-indigo-100 rounded-3xl mb-12 shadow-lg border border-white/50">
      
      {/* Shiny Background Effects */}
      {/* Large Soft Blue Glow Top Right */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-3xl -z-10 animate-pulse"></div>
      
      {/* Cyan Glow Bottom Left */}
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-cyan-100/50 rounded-full blur-3xl -z-10"></div>

      {/* Glass Shine Overlay (Diagonal Gradient) */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none skew-x-12 opacity-40"></div>

      <div className="relative z-10 px-8 py-12 md:py-20 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* LEFT SIDE: Text Content */}
        <div className="flex-1 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md border border-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 shadow-sm hover:shadow-md transition">
            <Sparkles size={16} className="text-yellow-500 fill-yellow-500" />
            <span>Premium Quality Store</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6 leading-tight">
            Shop Premium <br/>
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
              Tech & Lifestyle
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
            Discover curated collections of electronics, fashion, and home essentials. 
            High quality, fast delivery, and secure checkout guaranteed.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link 
              to="/products" 
              className="group inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-500/30 hover:-translate-y-1 w-full sm:w-auto"
            >
              <ShoppingBag size={22} className="group-hover:scale-110 transition-transform" />
              Start Shopping
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a 
              href="#categories" 
              className="inline-flex items-center justify-center gap-2 bg-white/80 backdrop-blur-sm text-slate-700 border border-blue-100 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:border-blue-200 transition-all duration-300 shadow-sm w-full sm:w-auto"
            >
              Browse Categories
            </a>
          </div>

          {/* Trust Signals */}
          <div className="mt-8 pt-6 border-t border-blue-100/50 flex flex-wrap justify-center lg:justify-start gap-6 text-sm text-slate-500 font-medium">
            <div className="flex items-center gap-2">
              <Truck size={18} className="text-emerald-500" /> Free Shipping
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-blue-500" /> Secure Payment
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Visual Product Showcase */}
        <div className="flex-1 relative h-[300px] lg:h-[400px] w-full max-w-md mx-auto lg:mx-0 hidden lg:block">
          {/* Floating Cards Container */}
          <div className="relative w-full h-full flex items-center justify-center perspective-1000">
            
            {previewProducts.map((product, index) => (
              <div 
                key={product.id}
                className={`absolute bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/60 w-48 transition-transform duration-500 hover:scale-105 cursor-pointer ${product.offset}`}
                style={{ 
                  zIndex: index === 1 ? 20 : 10,
                  transformStyle: 'preserve-3d'
                }}
              >
                {/* Image */}
                <div className="h-24 w-full bg-slate-100 rounded-lg overflow-hidden mb-3 relative group/img shadow-inner">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover group-hover/img:scale-110 transition duration-500"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded text-xs font-bold text-slate-800 shadow-sm border border-slate-100">
                    ★ {product.rating}
                  </div>
                </div>
                
                {/* Details */}
                <h4 className="font-bold text-slate-900 text-sm truncate mb-1">{product.title}</h4>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-blue-600 font-black text-lg">{product.price}</span>
                  <button className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition shadow-sm">
                    <ShoppingBag size={14} />
                  </button>
                </div>
              </div>
            ))}

            {/* Decorative Circle behind cards */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-indigo-100 rounded-full blur-2xl opacity-60 -z-10 scale-150"></div>
          </div>
        </div>

      </div>
    </div>
  );
}