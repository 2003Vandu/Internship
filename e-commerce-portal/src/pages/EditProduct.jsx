import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { getProductById, updateProduct } from '../services/productService'; // Import Update Service

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [productToEdit, setProductToEdit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false); // Track save status

  // Fetch existing data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProductToEdit(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  // Handle Save/Update
  const handleUpdate = async (updatedProduct) => {
    setSaving(true);
    try {
      // Send data to JSON Server
      await updateProduct(id, updatedProduct);
      
      alert("Product updated successfully in Database!");
      navigate(`/product/${id}`); // Redirect to details after success
    } catch (err) {
      alert(`Error saving: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (!productToEdit) return <div className="text-center py-10 text-rose-600">Product not found.</div>;

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6 text-slate-900">Edit Product</h1>
      <ProductForm 
        onAddProduct={handleUpdate} // Pass our async handler
        onCancel={() => navigate(-1)} 
        initialValues={productToEdit} 
        isEditing={true} // Optional prop to change button text
        saving={saving}   // Disable button while saving
      />
    </div>
  );
}