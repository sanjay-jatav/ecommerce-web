import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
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
  },
  {
    id: 'prod-5',
    name: 'Waterproof Travel Backpack',
    description: 'Durable 30L travel backpack with padded laptop compartment.',
    price: 59.99,
    stock: 35,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80'],
    category: { name: 'Accessories' }
  },
  {
    id: 'prod-6',
    name: '4K Ultra HD Action Camera',
    description: 'Capture waterproof adventures in 4K 60fps.',
    price: 249.00,
    stock: 18,
    images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80'],
    category: { name: 'Electronics' }
  }
];

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    API.get('/categories')
      .then(res => setCategories(res.data.length ? res.data : SAMPLE_CATEGORIES))
      .catch(() => setCategories(SAMPLE_CATEGORIES));
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams();
        if (selectedCategory) query.append('categoryId', selectedCategory);
        if (searchQuery) query.append('search', searchQuery);

        const res = await API.get(`/products?${query.toString()}`);
        if (res.data && res.data.length > 0) {
          setProducts(res.data);
        } else {
          setProducts(SAMPLE_PRODUCTS);
        }
      } catch (err) {
        setProducts(SAMPLE_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [selectedCategory, searchQuery]);

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h1 style={{ marginBottom: '24px' }}>All Products</h1>

      {/* Filter and Search Bar */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '30px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search products..."
          className="form-input"
          style={{ maxWidth: '300px' }}
          value={searchQuery}
          onChange={(e) => setSearchParams({ category: selectedCategory, search: e.target.value })}
        />

        <select
          className="form-input"
          style={{ maxWidth: '200px' }}
          value={selectedCategory}
          onChange={(e) => setSearchParams({ category: e.target.value, search: searchQuery })}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : products.length > 0 ? (
        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p style={{ color: '#64748b' }}>No products found matching your search criteria.</p>
      )}
    </div>
  );
};

export default ProductsPage;
