import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter, Download } from 'lucide-react';
import { getAllProducts } from '../services/productService'; // Assuming service exists
import StatCard from '../components/StatCard';
import ProductTable from '../components/ProductTable';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch Data
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Calculate Metrics
  const totalProducts = products.length;
  const availableProducts = products.filter(p => Number(p.stock) > 0).length;
  const outOfStockProducts = products.filter(p => Number(p.stock) <= 0).length;
  
  // Unique Categories Count
  const uniqueCategories = new Set(products.map(p => p.category)).size;

  // Sort by newest first (assuming ID increases or use createdAt if available)
  // Here we just slice the last 5 for "Recent" demo purposes
  const recentProducts = [...products].sort((a, b) => b.id - a.id).slice(0, 5);

  // Handle Delete (Simulation)
  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this product?")) {
      // In real app: call deleteProduct(id) service
      alert(`Deleted product ${id}`);
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview of your store performance</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
           <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-slate-300 text-slate-700 px-4 py-2.5 rounded-xl hover:bg-slate-50 transition font-medium text-sm">
             <Download size={18} /> Export CSV
           </button>
           <Link 
            to="/add-product" 
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl hover:bg-indigo-500 transition font-medium text-sm shadow-md shadow-indigo-500/20"
          >
            <Plus size={18} /> Add Product
          </Link>
        </div>
      </div>

      {/* Stats Grid: Responsive (1 col mobile, 2 cols tablet, 4 cols desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard 
          title="Total Products" 
          value={totalProducts} 
          type="total" 
          trend="+12%" 
        />
        <StatCard 
          title="Available Items" 
          value={availableProducts} 
          type="available" 
          trend={`${Math.round((availableProducts/totalProducts)*100)}%`} 
        />
        <StatCard 
          title="Out of Stock" 
          value={outOfStockProducts} 
          type="outofstock" 
          trend={outOfStockProducts > 0 ? "! Attention" : "Healthy"} 
        />
        <StatCard 
          title="Categories" 
          value={uniqueCategories} 
          type="categories" 
        />
      </div>

      {/* Recent Products Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-slate-900">Recent Products</h2>
          <Link to="/products" className="text-sm text-indigo-600 hover:underline font-medium">View All</Link>
        </div>
        
        {/* Pass sorted recent products to the responsive table */}
        <ProductTable 
          products={recentProducts} 
          onDelete={handleDelete} 
        />
      </div>

      {/* Quick Links / Additional Widgets (Optional) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="font-bold text-lg mb-2">System Status</h3>
            <p className="text-slate-400 text-sm mb-4">All systems operational. Last sync: Just now.</p>
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              Online
            </div>
         </div>
         
         <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 mb-2">Top Selling Category</h3>
            <p className="text-slate-500 text-sm mb-4">Based on current inventory distribution.</p>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-700">Electronics</span>
                <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">40%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '40%' }}></div>
              </div>
              
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm font-medium text-slate-700">Fashion</span>
                <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded">30%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-pink-500 h-2 rounded-full" style={{ width: '30%' }}></div>
              </div>
            </div>
         </div>
      </div>

    </div>
  );
}