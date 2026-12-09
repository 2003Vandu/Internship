
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext'; 
import ProtectedRoute from './components/ProtectedRoute'; 

import Header from './components/Header';
import Footer from './components/Footer';

// Page Imports - ENSURE PATHS MATCH YOUR FILE NAMES EXACTLY
import Home from './pages/Home';
import Products from './pages/Product'; // Note: You had 'Product' singular here. Check filename!
import ProductDetails from './pages/ProductDetails';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import Login from './pages/Login';      // <--- CHECK THIS IMPORT CAREFULLY
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';
import CartPage from './pages/CartPage';

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900 antialiased">
            
            <Header />
            
            <main className="flex-grow container mx-auto px-6 py-8 max-w-7xl">
              <Routes>
                {/* PUBLIC ROUTES: Anyone can access these */}
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<CartPage />} />
                
                {/* LOGIN PAGE: Public access allowed */}
                <Route path="/login" element={<Login />} />
                
                {/* PROTECTED ROUTES: Redirects to '/' if not logged in */}
                <Route 
                  path="/admin/dashboard" 
                  element={
                    <ProtectedRoute>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } 
                />
                
                <Route 
                  path="/add-product" 
                  element={
                    <ProtectedRoute>
                      <AddProduct />
                    </ProtectedRoute>
                  } 
                />
                
                <Route path="/edit-product/:id" element={<EditProduct />} />
                
                {/* 404 CATCH-ALL */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>

            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}
// Email: admin@shopmanager.com
// Password: password