import React from 'react';
import ProductForm from '../components/ProductForm';
import ProductList from '../components/ProductList';
import './Admin.css';

const Admin = ({ products, onProductAdded, onAddToCart }) => {
  return (
    <div className="admin-page">
      <div className="admin-container">
        <div className="admin-header">
          <h1>⚙️ Yönetim Paneli</h1>
          <p>Ürün ekleme ve yönetim işlemlerini buradan gerçekleştirin</p>
        </div>
        
        <div className="admin-content">
          <div className="admin-section">
            <div className="section-header">
              <h2>📦 Ürün Ekleme</h2>
              <p>Yeni ürün eklemek için aşağıdaki formu kullanın</p>
            </div>
            <ProductForm onProductAdded={onProductAdded} />
          </div>
          
          <div className="admin-section">
            <div className="section-header">
              <h2>📋 Mevcut Ürünler</h2>
              <p>Eklenen ürünleri görüntüleyin ve yönetin</p>
            </div>
            <div className="products-management">
              <div className="management-stats">
                <div className="stat-card">
                  <span className="stat-number">{products.length}</span>
                  <span className="stat-label">Toplam Ürün</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">
                    {products.reduce((sum, p) => sum + parseFloat(p.price), 0).toFixed(2)} TL
                  </span>
                  <span className="stat-label">Toplam Değer</span>
                </div>
                <div className="stat-card">
                  <span className="stat-number">
                    {products.length > 0 ? (products.reduce((sum, p) => sum + parseFloat(p.price), 0) / products.length).toFixed(2) : 0} TL
                  </span>
                  <span className="stat-label">Ortalama Fiyat</span>
                </div>
              </div>
              <ProductList products={products} onAddToCart={onAddToCart} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin; 