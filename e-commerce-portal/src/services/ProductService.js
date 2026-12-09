import axios from 'axios';

// ✅ Ensure this matches your running JSON Server port (You set it to 8000)
const API_URL = 'http://localhost:8000/products'; 

// 1. GET All Products
export const getAllProducts = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data; // Returns the array of products
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch products");
  }
};

// 2. GET Single Product by ID
export const getProductById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error("Product not found");
  }
};

// 3. ADD New Product (POST)
export const addProduct = async (newProduct) => {
  try {
    const response = await axios.post(API_URL, newProduct);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to add product");
  }
};

// ✅ NEW: UPDATE Existing Product (PATCH)
// This sends the changed data to the server to update db.json
export const updateProduct = async (id, updatedData) => {
  try {
    const response = await axios.patch(`${API_URL}/${id}`, updatedData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update product");
  }
};

// ✅ NEW: DELETE Product (DELETE)
// This removes the item from db.json permanently
export const deleteProduct = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return true; // Return success signal
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to delete product");
  }
};