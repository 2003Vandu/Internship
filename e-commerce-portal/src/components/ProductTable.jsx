import React from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Eye, ExternalLink } from 'lucide-react';

const ProductTable = ({ products, onDelete }) => {
  if (!products || products.length === 0) {
    return (
      <div className="text-center py-10 bg-white rounded-2xl border border-slate-200">
        <p className="text-slate-500">No recent products found.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Desktop Header */}
      <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
        <div className="col-span-4">Product Name</div>
        <div className="col-span-2">Category</div>
        <div className="col-span-2">Price</div>
        <div className="col-span-2">Stock</div>
        <div className="col-span-2 text-right">Actions</div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-slate-100">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-4 hover:bg-slate-50 transition-colors items-center"
          >
            {/* Mobile Label + Value Pattern */}
            
            {/* 1. Name & Image */}
            <div className="col-span-1 md:col-span-4 flex items-center gap-3">
              <img 
                src={product.image || 'https://placehold.co/50x50?text=IMG'} 
                alt={product.title} 
                className="w-10 h-10 rounded-lg object-cover hidden md:block"
              />
              <div>
                <Link to={`/product/${product.id}`} className="font-bold text-slate-900 hover:text-indigo-600 line-clamp-1 block">
                  {product.title}
                </Link>
                <span className="md:hidden text-xs text-slate-400">{product.category}</span>
              </div>
            </div>

            {/* 2. Category */}
            <div className="col-span-1 md:col-span-2">
              <span className="md:hidden text-xs font-bold text-slate-400 block mb-1">Category:</span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                {product.category}
              </span>
            </div>

            {/* 3. Price */}
            <div className="col-span-1 md:col-span-2">
              <span className="md:hidden text-xs font-bold text-slate-400 block mb-1">Price:</span>
              <span className="font-semibold text-slate-900">₹{Number(product.price).toFixed(2)}</span>
            </div>

            {/* 4. Stock Status */}
            <div className="col-span-1 md:col-span-2">
              <span className="md:hidden text-xs font-bold text-slate-400 block mb-1">Stock:</span>
              <span className={`px-2 py-1 rounded-lg text-xs font-bold ${
                Number(product.stock) > 0 
                  ? 'bg-emerald-100 text-emerald-700' 
                  : 'bg-rose-100 text-rose-700'
              }`}>
                {Number(product.stock) > 0 ? `${product.stock} In Stock` : 'Out of Stock'}
              </span>
            </div>

            {/* 5. Actions */}
            <div className="col-span-1 md:col-span-2 flex justify-end gap-2 mt-2 md:mt-0">
               <Link 
                to={`/edit-product/${product.id}`}
                className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                title="Edit"
              >
                <Edit size={16} />
              </Link>
              <button 
                onClick={() => onDelete(product.id)}
                className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Footer Pagination Placeholder */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 text-center">
         <span className="text-xs text-slate-500">Showing latest {Math.min(products.length, 10)} entries</span>
      </div>
    </div>
  );
};

export default ProductTable;