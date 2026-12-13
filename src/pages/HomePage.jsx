import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import ProductCard from '../components/ProductCard';

const SAMPLE_CATEGORIES = [
  { id: 'cat-1', name: 'Electronics' },
  { id: 'cat-2', name: 'Fashion & Footwear' },
  { id: 'cat-3', name: 'Accessories & Gadgets' }
];

const SAMPLE_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Wireless Noise-Canceling Headphones',
    description: 'Premium over-ear wireless headphones with active noise cancellation.',
    price: 199.99,
    stock: 25,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'],
    category: { name: 'Electronics' }
  },
  {
    id: 'prod-2',
    name: 'Ultra Slim Laptop Pro 15"',
    description: 'High-performance laptop featuring M2 processor, 16GB RAM.',
    price: 1299.00,
    stock: 12,
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80'],
    category: { name: 'Electronics' }
  },
  {
    id: 'prod-3',
    name: 'Smart Fitness Watch Series X',
    description: 'Track your workouts, heart rate, sleep quality, and GPS.',
    price: 149.50,
    stock: 40,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'],
    category: { name: 'Accessories' }
  },
  {
    id: 'prod-4',
    name: 'Classic White Leather Sneakers',
    description: 'Minimalist leather sneakers designed for maximum everyday comfort.',
    price: 89.99,
    stock: 50,
    images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80'],
    category: { name: 'Fashion' }
  }
];

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          API.get('/products'),
          API.get('/categories')
        ]);

        if (prodRes.data && prodRes.data.length > 0) {
          setFeaturedProducts(prodRes.data.slice(0, 8));
        } else {
          setFeaturedProducts(SAMPLE_PRODUCTS);
        }

        if (catRes.data && catRes.data.length > 0) {
          setCategories(catRes.data);
        } else {
          setCategories(SAMPLE_CATEGORIES);
        }
      } catch (err) {
        console.log('Using sample fallback data for instant preview');
        setFeaturedProducts(SAMPLE_PRODUCTS);
        setCategories(SAMPLE_CATEGORIES);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <div style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)', color: 'white', padding: '80px 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '16px' }}>Discover Next-Gen Shopping</h1>
          <p style={{ fontSize: '1.2rem', color: '#bfdbfe', maxWidth: '600px', margin: '0 auto 24px' }}>
            High performance products at unbeatable prices with PostgreSQL backend.
          </p>
          <Link to="/products" className="btn btn-primary" style={{ background: 'white', color: '#1e3a8a', padding: '12px 28px', fontSize: '1.1rem', fontWeight: 'bold' }}>
            Shop Now
          </Link>
        </div>
      </div>

      {/* Categories */}
      <div className="container" style={{ marginTop: '40px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '20px' }}>Shop by Category</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px' }}>
          {categories.map(cat => (
            <Link key={cat.id} to={`/products?category=${cat.id}`} style={{ background: 'white', padding: '20px', borderRadius: '10px', textAlign: 'center', border: '1px solid #e2e8f0', fontWeight: '600', color: '#334155' }}>
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="container" style={{ marginTop: '50px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '20px' }}>Featured Products</h2>
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div className="product-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
