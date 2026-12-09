import React, { useState, useEffect } from 'react';
import { Save, X, Image as ImageIcon, AlertCircle } from 'lucide-react';

const ProductForm = ({ onAddProduct, onCancel, initialValues, saving = false, isEditing = false }) => {
  
  // 1. Initial State Setup
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    stock: '',
    image: '',
    status: 'In Stock'
  });

  const [errors, setErrors] = useState({});

  // 2. Pre-fill form if Editing
  useEffect(() => {
    if (isEditing && initialValues) {
      setFormData({
        title: initialValues.title || '',
        description: initialValues.description || '',
        category: initialValues.category || '',
        price: String(initialValues.price || ''),
        stock: String(initialValues.stock || ''),
        image: initialValues.image || '',
        status: initialValues.status || 'In Stock'
      });
    } else {
      // Reset for Add mode
      setFormData({
        title: '',
        description: '',
        category: '',
        price: '',
        stock: '',
        image: '',
        status: 'In Stock'
      });
      setErrors({});
    }
  }, [initialValues, isEditing]);

  // 3. Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // 4. Validation Logic
  const validate = () => {
    let newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    
    if (!formData.price || Number(formData.price) <= 0) {
      newErrors.price = 'Price must be positive';
    }

    if (formData.stock === '' || Number(formData.stock) < 0) {
      newErrors.stock = 'Stock cannot be negative';
    }

    // Basic Image URL check
    if (formData.image && !formData.image.startsWith('http')) {
       newErrors.image = 'Must start with http:// or https://';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 5. Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validate()) {
      const productData = {
        ...formData,
        id: isEditing ? initialValues.id : Date.now().toString(),
        price: Number(formData.price),
        stock: Number(formData.stock),
        rating: isEditing ? (initialValues.rating || 0) : 0,
      };
      
      try {
        await onAddProduct(productData); 
      } catch (err) {
        console.error("Submission failed", err);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="bg-slate-900 px-6 py-4 flex justify-between items-center">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Save size={20} /> 
          {isEditing ? 'Edit Product' : 'Add New Product'}
        </h2>
        <button onClick={onCancel} className="text-slate-400 hover:text-white transition" type="button">
          <X size={24} />
        </button>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Title */}
        <div className="col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Product Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`w-full px-4 py-2 rounded-xl border ${errors.title ? 'border-rose-500 bg-rose-50' : 'border-slate-300'} focus:ring-2 focus:ring-indigo-500 outline-none transition`}
            placeholder="e.g. Wireless Headphones"
          />
          {errors.title && <p className="text-rose-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/> {errors.title}</p>}
        </div>

        {/* Description */}
        <div className="col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            className={`w-full px-4 py-2 rounded-xl border ${errors.description ? 'border-rose-500 bg-rose-50' : 'border-slate-300'} focus:ring-2 focus:ring-indigo-500 outline-none transition`}
            placeholder="Describe features..."
          />
          {errors.description && <p className="text-rose-500 text-xs mt-1">{errors.description}</p>}
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={`w-full px-4 py-2 rounded-xl border ${errors.category ? 'border-rose-500 bg-rose-50' : 'border-slate-300'} focus:ring-2 focus:ring-indigo-500 outline-none transition`}
          >
            <option value="">Select Category</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Fitness">Fitness</option>
            <option value="Accessories">Accessories</option>
            <option value="Kitchen">Kitchen</option>
            <option value="Apparel">Apparel</option>
          </select>
          {errors.category && <p className="text-rose-500 text-xs mt-1">{errors.category}</p>}
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
          >
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Price (₹) *</label>
          <input
            type="number"
            step="0.01"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className={`w-full px-4 py-2 rounded-xl border ${errors.price ? 'border-rose-500 bg-rose-50' : 'border-slate-300'} focus:ring-2 focus:ring-indigo-500 outline-none transition`}
            placeholder="0.00"
          />
          {errors.price && <p className="text-rose-500 text-xs mt-1">{errors.price}</p>}
        </div>

        {/* Stock */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Stock Quantity *</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            className={`w-full px-4 py-2 rounded-xl border ${errors.stock ? 'border-rose-500 bg-rose-50' : 'border-slate-300'} focus:ring-2 focus:ring-indigo-500 outline-none transition`}
            placeholder="0"
          />
          {errors.stock && <p className="text-rose-500 text-xs mt-1">{errors.stock}</p>}
        </div>

        {/* Image URL */}
        <div className="col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Product Image URL</label>
          <div className="relative">
            <ImageIcon className="absolute left-3 top-2.5 text-slate-400" size={20} />
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-2 rounded-xl border ${errors.image ? 'border-rose-500 bg-rose-50' : 'border-slate-300'} focus:ring-2 focus:ring-indigo-500 outline-none transition`}
              placeholder="https://images.unsplash.com/..."
            />
          </div>
          {errors.image && <p className="text-rose-500 text-xs mt-1">{errors.image}</p>}
          
          {/* Live Preview */}
          {formData.image && formData.image.startsWith('http') && (
             <div className="mt-2 h-32 w-32 bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
                <img src={formData.image} alt="Preview" className="w-full h-full object-cover" onError={(e)=>{e.target.style.display='none'}}/>
             </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="col-span-2 flex justify-end gap-4 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="px-6 py-2.5 rounded-xl text-slate-600 font-medium hover:bg-slate-100 transition disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className={`px-8 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-500 shadow-md transition flex items-center gap-2 ${saving ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {saving ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </>
            ) : (
              <>
                <Save size={18} /> 
                {isEditing ? 'Update Product' : 'Save Product'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;