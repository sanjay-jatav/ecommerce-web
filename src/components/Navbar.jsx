import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, User, LogOut, PackageCheck, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="brand">⚡ E-Shop</Link>
        <div className="nav-links">
          <Link to="/" className="nav-item">Home</Link>
          <Link to="/products" className="nav-item">Products</Link>

          <Link to="/cart" className="nav-item flex items-center">
            <ShoppingCart size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
            Cart <span className="cart-badge">{cartItemCount}</span>
          </Link>

          {user ? (
            <>
              <Link to="/orders" className="nav-item flex items-center">
                <PackageCheck size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                Orders
              </Link>
              {user.role === 'ADMIN' && (
                <Link to="/admin" className="nav-item flex items-center" style={{ color: '#2563eb', fontWeight: 'bold' }}>
                  <LayoutDashboard size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                  Admin
                </Link>
              )}
              <span className="nav-item" style={{ fontWeight: 'bold' }}>Hi, {user.name}</span>
              <button onClick={handleLogout} className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
