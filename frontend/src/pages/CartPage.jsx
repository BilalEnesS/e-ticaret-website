import React, { useState } from 'react';
import axios from 'axios';
import Cart from '../components/Cart';
import './CartPage.css';

const CartPage = ({ cart, onClearCart, totalPrice, user }) => {
  const [loading, setLoading] = useState(false);

  const removeFromCart = async (productId) => {
    if (!user) return;
    
    setLoading(true);
    try {
      await axios.delete(`http://localhost:5231/api/cart/${user.id}/${productId}`);
      // Sepeti yeniden yükle
      window.location.reload();
    } catch (err) {
      console.error('Ürün sepetten çıkarılırken hata:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (!user) return;
    
    setLoading(true);
    try {
      await axios.put(`http://localhost:5231/api/cart/${user.id}/${productId}`, {
        quantity: newQuantity
      });
      // Sepeti yeniden yükle
      window.location.reload();
    } catch (err) {
      console.error('Miktar güncellenirken hata:', err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="cart-page">
      <div className="cart-page-container">
        <div className="cart-page-header">
          <h1>🛒 Alışveriş Sepetim</h1>
          <p>Sepetinizdeki ürünleri inceleyin ve ödeme işlemini tamamlayın</p>
        </div>
        
        <div className="cart-content">
          <div className="cart-main">
            <Cart 
              cart={cart} 
              onClearCart={onClearCart} 
              totalPrice={totalPrice}
              onRemoveFromCart={removeFromCart}
              onUpdateQuantity={updateQuantity}
              loading={loading}
            />
          </div>
          
          <div className="cart-sidebar">
            <div className="order-summary">
              <h3>📋 Sipariş Özeti</h3>
              <div className="summary-item">
                <span>Ara Toplam:</span>
                <span>{totalPrice.toFixed(2)} TL</span>
              </div>
              <div className="summary-item">
                <span>Kargo:</span>
                <span>{totalPrice > 100 ? 'Ücretsiz' : '15.00 TL'}</span>
              </div>
              <div className="summary-item total">
                <span>Toplam:</span>
                <span>{(totalPrice > 100 ? totalPrice : totalPrice + 15).toFixed(2)} TL</span>
              </div>
              
              <div className="shipping-info">
                <h4>🚚 Kargo Bilgileri</h4>
                <p>100 TL üzeri alışverişlerde kargo ücretsiz!</p>
                <p>Kargo süresi: 1-3 iş günü</p>
              </div>
            </div>
            
            <div className="secure-checkout">
              <div className="security-badges">
                <span className="badge">🔒 SSL Güvenli</span>
                <span className="badge">💳 Güvenli Ödeme</span>
                <span className="badge">↩️ Kolay İade</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage; 