import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>🛍️ Mini E-Ticaret</h3>
          <p>Güvenilir alışveriş deneyimi için buradayız.</p>
          <div className="social-links">
            <a href="#" className="social-link">📘</a>
            <a href="#" className="social-link">📷</a>
            <a href="#" className="social-link">🐦</a>
            <a href="#" className="social-link">💼</a>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>Hızlı Linkler</h4>
          <ul className="footer-links">
            <li><a href="#home">Ana Sayfa</a></li>
            <li><a href="#products">Ürünler</a></li>
            <li><a href="#cart">Sepet</a></li>
            <li><a href="#admin">Yönetim</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Müşteri Hizmetleri</h4>
          <ul className="footer-links">
            <li><a href="#contact">İletişim</a></li>
            <li><a href="#shipping">Kargo Bilgileri</a></li>
            <li><a href="#returns">İade Politikası</a></li>
            <li><a href="#faq">Sık Sorulan Sorular</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>İletişim</h4>
          <div className="contact-info">
            <p>📧 info@minieticaret.com</p>
            <p>📞 +90 555 123 45 67</p>
            <p>📍 İstanbul, Türkiye</p>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>&copy; 2024 Mini E-Ticaret. Tüm hakları saklıdır.</p>
          <div className="footer-bottom-links">
            <a href="#privacy">Gizlilik Politikası</a>
            <a href="#terms">Kullanım Şartları</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 