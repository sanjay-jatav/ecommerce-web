import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/axios';
import { Trash2 } from 'lucide-react';

const CartPage = () => {
  const { cartItems, total, updateQuantity, removeFromCart, clearCartState } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [shippingAddress, setShippingAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2>Please log in to view your cart</h2>
        <Link to="/login" className="btn btn-primary" style={{ marginTop: '16px', display: 'inline-block' }}>Go to Login</Link>
      </div>
    );
  }

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!shippingAddress) {
      alert('Please provide a shipping address');
      return;
    }
    setLoading(true);
    try {
      await API.post('/orders', { shippingAddress });
      alert('Order placed successfully!');
      clearCartState();
      navigate('/orders');
    } catch (err) {
      alert(err.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '24px' }}>Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div style={{ background: 'white', padding: '40px', borderRadius: '10px', textAlign: 'center' }}>
          <p style={{ color: '#64748b', marginBottom: '16px' }}>Your cart is empty.</p>
          <Link to="/products" className="btn btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
          <div>
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map(item => (
                  <tr key={item.id}>
                    <td>
                      <strong style={{ display: 'block' }}>{item.product.name}</strong>
                    </td>
                    <td>${item.product.price.toFixed(2)}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                        className="form-input"
                        style={{ width: '60px' }}
                      />
                    </td>
                    <td>${(item.product.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button onClick={() => removeFromCart(item.id)} className="btn btn-danger" style={{ padding: '6px 10px' }}>
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ background: 'white', padding: '24px', borderRadius: '10px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
            <h3 style={{ marginBottom: '16px' }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '1.2rem', fontWeight: 'bold' }}>
              <span>Total:</span>
              <span style={{ color: '#059669' }}>${total.toFixed(2)}</span>
            </div>

            <form onSubmit={handleCheckout}>
              <div className="form-group">
                <label>Shipping Address</label>
                <textarea
                  required
                  rows="3"
                  className="form-input"
                  placeholder="Enter full delivery address..."
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                />
              </div>
              <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
                {loading ? 'Processing...' : 'Place Order'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
