import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    await addToCart(product.id, 1);
    alert(`${product.name} added to cart!`);
  };

  const defaultImg = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80';

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <img
          src={(product.images && product.images[0]) || defaultImg}
          alt={product.name}
          className="product-img"
        />
      </Link>
      <div className="product-info">
        <span className="product-category">{product.category?.name || 'General'}</span>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
        <div className="product-price">${product.price.toFixed(2)}</div>
        <button onClick={handleAddToCart} className="btn btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <ShoppingCart size={16} /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
