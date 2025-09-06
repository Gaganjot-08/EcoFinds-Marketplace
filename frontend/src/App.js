import React, { useState, useEffect, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';

// Import all components and pages
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import ProductFeed from './pages/ProductFeed';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import AddProduct from './pages/AddProduct';
// (Add imports for your other pages here)

// Create contexts to share login state and cart state
export const AuthContext = createContext();
export const CartContext = createContext();

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart')) || []);
  // (other states like searchTerm, etc.)

  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        try {
          const res = await fetch('/users/me/', { headers: { 'Authorization': `Bearer ${token}` } });
          if (res.ok) {
            setUser(await res.json());
          } else {
            logout();
          }
        } catch {
          logout();
        }
      }
    };
    fetchUser();
  }, [token]);

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, setToken, user, setUser, logout }}>
      {/* =================================================================
          THIS IS THE CORRECTED LINE. It now provides the actual 'cart' state
          and the 'setCart' function to the rest of the application.
          =================================================================
      */}
      <CartContext.Provider value={{ cart, setCart }}>
        <Router>
          <div className="bg-gray-50 min-h-screen flex flex-col">
            <Navbar />
            <main className="container mx-auto p-4 md:p-6 flex-grow">
              <Routes>
                <Route path="/" element={<ProductFeed token={token} />} />
                <Route path="/login" element={!token ? <Login /> : <Navigate to="/" />} />
                <Route path="/add-product" element={token ? <AddProduct /> : <Navigate to="/login" />} />
                {/* (Add all your other routes here) */}
              </Routes>
            </main>
            <Chatbot />
            <Footer />
          </div>
        </Router>
      </CartContext.Provider>
    </AuthContext.Provider>
  );
}

export default App;