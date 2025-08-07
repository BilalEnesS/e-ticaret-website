import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ cartCount = 0, isLoggedIn = false, onLoginStatusChange }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, [isLoggedIn]);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    setUser(null);
    if (onLoginStatusChange) {
      onLoginStatusChange(false);
    }
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/" className="brand-link">
            <h1>🛍️ Mini E-Ticaret</h1>
          </Link>
        </div>
        <div className="navbar-menu">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Ana Sayfa
          </Link>
          <Link to="/products" className={`nav-link ${isActive('/products') ? 'active' : ''}`}>
            Ürünler
          </Link>
          <Link to="/cart" className={`nav-link ${isActive('/cart') ? 'active' : ''}`}>
            Sepet
          </Link>
          <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`}>
            Yönetim
          </Link>
          {isLoggedIn && (
            <Link to="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>
              Profil
            </Link>
          )}
        </div>
        <div className="navbar-right">
          <Link to="/cart" className="navbar-cart">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cartCount}</span>
          </Link>
          
          {isLoggedIn && (
            <div className="user-menu">
              <Link to="/profile" className="user-link">
                <span className="user-avatar">
                  {user?.firstName && user?.lastName 
                    ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
                    : user?.username?.[0]?.toUpperCase() || 'U'
                  }
                </span>
                <span className="user-name">
                  {user?.firstName && user?.lastName 
                    ? `${user.firstName} ${user.lastName}`
                    : user?.username || 'Kullanıcı'
                  }
                </span>
              </Link>
              <button onClick={handleLogout} className="logout-btn">
                Çıkış
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 