import React from 'react';
import ProductList from '../components/ProductList';
import './Home.css';

const Home = ({ products, onAddToCart }) => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1>🛍️ Mini E-Ticaret'e Hoş Geldiniz</h1>
            <p>Kaliteli ürünler, uygun fiyatlar ve güvenilir alışveriş deneyimi</p>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Mutlu Müşteri</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Ürün Çeşidi</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Müşteri Desteği</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ürünler Bölümü */}
      <section className="products-section">
        <div className="products-container">
          <div className="section-header">
            <h2>🔥 Öne Çıkan Ürünler</h2>
            <p>En popüler ve en çok tercih edilen ürünlerimizi keşfedin</p>
          </div>
          <ProductList products={products} onAddToCart={onAddToCart} />
        </div>
      </section>

      {/* Özellikler Bölümü */}
      <section className="features-section">
        <div className="features-container">
          <h2>✨ Neden Bizi Tercih Etmelisiniz?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Hızlı Kargo</h3>
              <p>24 saat içinde kargoya teslim</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Güvenli Ödeme</h3>
              <p>SSL sertifikalı güvenli ödeme</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">↩️</div>
              <h3>Kolay İade</h3>
              <p>14 gün içinde ücretsiz iade</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>7/24 Destek</h3>
              <p>Canlı destek hizmeti</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 