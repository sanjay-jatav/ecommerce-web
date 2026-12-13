import React, { useEffect, useState, useContext } from 'react';
import API from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { Plus, Edit3, Trash2 } from 'lucide-react';

const AdminDashboardPage = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('products');

  // New Category Form
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');

  // New Product Form
  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodStock, setProdStock] = useState('');
  const [prodCatId, setProdCatId] = useState('');
  const [prodImg, setProdImg] = useState('');

  const loadData = async () => {
    try {
      const [pRes, cRes, oRes] = await Promise.all([
        API.get('/products'),
        API.get('/categories'),
        API.get('/orders/all')
      ]);
      setProducts(pRes.data);
      setCategories(cRes.data);
      setOrders(oRes.data);
    } catch (err) {
      console.error('Admin data fetch error', err);
    }
  };

  useEffect(() => {
    if (user && user.role === 'ADMIN') {
      loadData();
    }
  }, [user]);

  if (!user || user.role !== 'ADMIN') {
    return <div className="container" style={{ padding: '40px' }}><h2>Access Denied: Admin Only</h2></div>;
  }

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      await API.post('/categories', { name: catName, description: catDesc });
      alert('Category Created!');
      setCatName('');
      setCatDesc('');
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating category');
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      await API.post('/products', {
        name: prodName,
        description: prodDesc,
        price: parseFloat(prodPrice),
        stock: parseInt(prodStock),
        categoryId: prodCatId,
        images: prodImg ? [prodImg] : []
      });
      alert('Product Created!');
      setProdName('');
      setProdDesc('');
      setProdPrice('');
      setProdStock('');
      setProdImg('');
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating product');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Delete this product?')) {
      await API.delete(`/products/${id}`);
      loadData();
    }
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    await API.put(`/orders/${orderId}/status`, { status });
    loadData();
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '24px' }}>Admin Dashboard</h1>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <button className={`btn ${activeTab === 'products' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('products')}>
          Products ({products.length})
        </button>
        <button className={`btn ${activeTab === 'categories' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('categories')}>
          Categories ({categories.length})
        </button>
        <button className={`btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('orders')}>
          Orders ({orders.length})
        </button>
      </div>

      {/* PRODUCTS TAB */}
      {activeTab === 'products' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
          {/* Create Product Form */}
          <div style={{ background: 'white', padding: '24px', borderRadius: '10px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
            <h3><Plus size={18} style={{ display: 'inline', verticalAlign: 'middle' }} /> Add New Product</h3>
            <form onSubmit={handleCreateProduct} style={{ marginTop: '16px' }}>
              <div className="form-group">
                <label>Product Name</label>
                <input required className="form-input" value={prodName} onChange={e => setProdName(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea required rows="2" className="form-input" value={prodDesc} onChange={e => setProdDesc(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Price ($)</label>
                <input required type="number" step="0.01" className="form-input" value={prodPrice} onChange={e => setProdPrice(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Stock Quantity</label>
                <input required type="number" className="form-input" value={prodStock} onChange={e => setProdStock(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select required className="form-input" value={prodCatId} onChange={e => setProdCatId(e.target.value)}>
                  <option value="">Select Category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Image URL (Optional)</label>
                <input className="form-input" placeholder="https://..." value={prodImg} onChange={e => setProdImg(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Create Product</button>
            </form>
          </div>

          {/* Product List */}
          <div>
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td><strong>{p.name}</strong></td>
                    <td>{p.category?.name}</td>
                    <td>${p.price.toFixed(2)}</td>
                    <td>{p.stock}</td>
                    <td>
                      <button onClick={() => handleDeleteProduct(p.id)} className="btn btn-danger" style={{ padding: '4px 8px' }}>
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CATEGORIES TAB */}
      {activeTab === 'categories' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
          <div style={{ background: 'white', padding: '24px', borderRadius: '10px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
            <h3><Plus size={18} style={{ display: 'inline', verticalAlign: 'middle' }} /> Add New Category</h3>
            <form onSubmit={handleCreateCategory} style={{ marginTop: '16px' }}>
              <div className="form-group">
                <label>Category Name</label>
                <input required className="form-input" value={catName} onChange={e => setCatName(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows="2" className="form-input" value={catDesc} onChange={e => setCatDesc(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Create Category</button>
            </form>
          </div>

          <div>
            <table className="table">
              <thead>
                <tr>
                  <th>Category Name</th>
                  <th>Slug</th>
                  <th>Products Count</th>
                </tr>
              </thead>
              <tbody>
                {categories.map(c => (
                  <tr key={c.id}>
                    <td><strong>{c.name}</strong></td>
                    <td>{c.slug}</td>
                    <td>{c._count?.products || 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ORDERS TAB */}
      {activeTab === 'orders' && (
        <div>
          <table className="table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td>#{o.id.substring(0, 8)}</td>
                  <td>{o.user?.name} ({o.user?.email})</td>
                  <td>${o.totalAmount.toFixed(2)}</td>
                  <td>
                    <span style={{ fontWeight: 'bold' }}>{o.status}</span>
                  </td>
                  <td>
                    <select
                      value={o.status}
                      onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                      className="form-input"
                      style={{ padding: '4px 8px', width: 'auto' }}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="PAID">PAID</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
