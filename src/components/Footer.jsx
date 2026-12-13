import React from 'react';

const Footer = () => {
  return (
    <footer style={{ background: '#0f172a', color: '#94a3b8', padding: '40px 0', marginTop: '60px' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h3 style={{ color: '#fff', marginBottom: '10px' }}>⚡ E-Shop</h3>
        <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>Dynamic Full-Stack E-commerce Platform built with React, Node.js & PostgreSQL</p>
        <p style={{ fontSize: '0.8rem', color: '#64748b' }}>© {new Date().getFullYear()} E-Shop Inc. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
