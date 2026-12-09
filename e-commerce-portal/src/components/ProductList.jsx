import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products }) => {
  if (!Array.isArray(products) || products.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 shadow-sm">
        <p className="text-slate-500 text-lg font-medium">No products match your search criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product, index) => (
        <ProductCard key={product.id || index} product={product} />
      ))}
    </div>
  );
};

export default ProductList;