import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Stores user info or just true/false
  const [token, setToken] = useState(localStorage.getItem('auth_token'));
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on initial load
  useEffect(() => {
    if (token) {
      // In a real app, you might decode JWT here to get user details
      setUser({ name: 'Admin User', role: 'admin' }); 
    } else {
      setUser(null);
    }
    setLoading(false);
  }, [token]);

  // LOGIN FUNCTION
  const login = (credentials) => {
    // SIMULATE API CALL
    // In a real app: const response = await api.post('/login', credentials);
    
    if (credentials.email === 'admin@shopmanager.com' && credentials.password === 'password') {
      const fakeToken = 'fake-jwt-token-' + Date.now();
      
      localStorage.setItem('auth_token', fakeToken);
      setToken(fakeToken);
      setUser({ name: 'Admin User', email: credentials.email, role: 'admin' });
      
      return { success: true };
    } else {
      return { success: false, message: 'Invalid Email or Password' };
    }
  };

  // LOGOUT FUNCTION
  const logout = () => {
    localStorage.removeItem('auth_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};