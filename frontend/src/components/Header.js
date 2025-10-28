import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

function Header({ isAuthenticated, user, onLogout, cartCount }) {
  const navigate = useNavigate();
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <h1>🛒 Fresh Grocery</h1>
          </Link>
          
          <nav className="nav">
            <Link to="/" className="nav-link">Products</Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/cart" className="nav-link">
                  Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
                </Link>
                <Link to="/orders" className="nav-link">Orders</Link>
                <Link to="/profile" className="nav-link">Profile</Link>
                <span className="user-name">Hi, {user?.first_name || 'User'}</span>
                <button onClick={() => { onLogout(); navigate('/'); }} className="btn btn-secondary">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/register" className="btn btn-primary">Sign Up</Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
