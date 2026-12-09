import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { addProduct } from '../services/productService'; // Import Add Service

export default function AddProduct() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const handleAdd = async (newProduct) => {
    setSaving(true);
    try {
      // Send data to JSON Server
      await addProduct(newProduct);
      
      alert("New product added to Database!");
      navigate('/products'); // Redirect to list
    } catch (err) {
      alert(`Error adding product: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6 text-slate-900">Create New Product</h1>
      <ProductForm 
        onAddProduct={handleAdd} 
        onCancel={() => navigate(-1)} 
        saving={saving}
      />
    </div>
  );
}