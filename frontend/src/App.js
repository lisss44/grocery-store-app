import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Login from './components/Login';
import Register from './components/Register';
import Orders from './components/Orders';
import UserProfile from './components/UserProfile';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [cartCount, setCartCount] = useState(0);

  const handleLogin = (newToken, userData) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(newToken);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    setToken(null);
    setUser(null);
    setCartCount(0);
  };

  return (
    <Router>
      <div className="App">
        <Header 
          isAuthenticated={!!token} 
          user={user}
          onLogout={handleLogout} 
          cartCount={cartCount}
        />
        <main className="container">
          <Routes>
            <Route path="/" element={<ProductList token={token} setCartCount={setCartCount} />} />
            <Route path="/cart" element={token ? <Cart token={token} setCartCount={setCartCount} /> : <Navigate to="/login" />} />
            <Route path="/orders" element={token ? <Orders token={token} /> : <Navigate to="/login" />} />
            <Route path="/profile" element={token ? <UserProfile /> : <Navigate to="/login" />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register onRegister={handleLogin} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
