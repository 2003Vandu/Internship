import React from 'react';
import { Package, CheckCircle, AlertTriangle, Layers } from 'lucide-react';

// Map icons based on title or pass specific icon
const getIcon = (type) => {
  switch(type) {
    case 'total': return <Package size={24} className="text-indigo-600" />;
    case 'available': return <CheckCircle size={24} className="text-emerald-600" />;
    case 'outofstock': return <AlertTriangle size={24} className="text-rose-600" />;
    case 'categories': return <Layers size={24} className="text-amber-600" />;
    default: return <Package size={24} className="text-slate-600" />;
  }
};

const StatCard = ({ title, value, type = 'default', trend }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-black text-slate-900 mt-1">{value}</h3>
        {trend && (
          <span className={`text-xs font-bold mt-2 inline-block px-2 py-0.5 rounded-full ${
            trend.startsWith('+') ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
          }`}>
            {trend} this month
          </span>
        )}
      </div>
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
        {getIcon(type)}
      </div>
    </div>
  );
};

export default StatCard;