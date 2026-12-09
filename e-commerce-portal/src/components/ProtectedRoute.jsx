import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Show loader while checking auth status
  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Checking authentication...</div>;
  }

  // If no user/token, redirect to Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated, render the protected content (Dashboard)
  return children;
};

export default ProtectedRoute;