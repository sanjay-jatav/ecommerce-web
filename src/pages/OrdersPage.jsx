import React, { useEffect, useState } from 'react';
import API from '../api/axios';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/orders/my-orders')
      .then(res => setOrders(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container" style={{ padding: '40px' }}><p>Loading orders...</p></div>;

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '24px' }}>My Orders</h1>

      {orders.length === 0 ? (
        <div style={{ background: 'white', padding: '40px', borderRadius: '10px', textAlign: 'center' }}>
          <p style={{ color: '#64748b' }}>No orders found.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {orders.map(order => (
            <div key={order.id} style={{ background: 'white', padding: '20px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                <div>
                  <strong>Order ID:</strong> #{order.id.substring(0, 8)}...
                  <span style={{ marginLeft: '12px', color: '#64748b', fontSize: '0.9rem' }}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    fontSize: '0.85rem',
                    fontWeight: 'bold',
                    background: order.status === 'PAID' ? '#dcfce7' : order.status === 'SHIPPED' ? '#dbeafe' : '#fef3c7',
                    color: order.status === 'PAID' ? '#166534' : order.status === 'SHIPPED' ? '#1e40af' : '#92400e'
                  }}>
                    {order.status}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '12px' }}>
                {order.items.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '0.95rem' }}>
                    <span>{item.product.name} x {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #f1f5f9', pt: '8px', fontWeight: 'bold' }}>
                <span>Total Amount:</span>
                <span style={{ color: '#059669' }}>${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
