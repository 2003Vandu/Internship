import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-10 mt-auto border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <h4 className="text-white font-semibold text-lg mb-3">ShopManager Portal</h4>
          <p className="text-sm text-slate-400">
            A powerful frontend E-Commerce product management portal built with React and Tailwind CSS for seamless administrative and buyer experiences.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold text-lg mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-indigo-400 transition">Home Catalog</a></li>
            <li><a href="/products" className="hover:text-indigo-400 transition">All Products</a></li>
            <li><a href="/admin" className="hover:text-indigo-400 transition">Admin Dashboard</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-lg mb-3">Tech Stack</h4>
          <p className="text-sm text-slate-400">React.js • Vite • Tailwind CSS • Lucide Icons • REST API Ready</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-6 border-t border-slate-900 text-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} E-Commerce Product Management Portal. All rights reserved.</p>
      </div>
    </footer>
  );
}