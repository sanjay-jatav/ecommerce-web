import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { ShoppingCart, CheckCircle } from 'lucide-react';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="container" style={{ padding: '40px' }}><p>Loading...</p></div>;
  if (!product) return <div className="container" style={{ padding: '40px' }}><p>Product not found.</p></div>;

  const defaultImg = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80';

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    await addToCart(product.id, quantity);
    alert('Product added to cart!');
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', background: 'white', padding: '32px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
        <div>
          <img
            src={(product.images && product.images[0]) || defaultImg}
            alt={product.name}
            style={{ width: '100%', borderRadius: '8px', objectFit: 'cover', maxCapacity: '400px' }}
          />
        </div>
        <div>
          <span style={{ color: '#2563eb', fontWeight: '600', fontSize: '0.9rem' }}>{product.category?.name}</span>
          <h1 style={{ fontSize: '2rem', margin: '8px 0 16px' }}>{product.name}</h1>
          <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#059669', marginBottom: '16px' }}>${product.price.toFixed(2)}</p>

          <p style={{ color: '#475569', lineHeight: '1.6', marginBottom: '24px' }}>{product.description}</p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: '#16a34a' }}>
            <CheckCircle size={18} /> In Stock ({product.stock} items remaining)
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <label style={{ fontWeight: '500' }}>Quantity:</label>
            <input
              type="number"
              min="1"
              max={product.stock || 10}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="form-input"
              style={{ width: '80px' }}
            />
          </div>

          <button onClick={handleAddToCart} className="btn btn-primary" style={{ width: '100%', padding: '12px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <ShoppingCart size={20} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
