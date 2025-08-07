import React from 'react';
import './Cart.css';

const Cart = ({ cart, onClearCart, totalPrice, onRemoveFromCart, onUpdateQuantity, loading }) => {
  return (
    <section className="cart-section">
      <div className="cart-container">
        <h2>🛒 Sepet</h2>
        
        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <p>Sepetiniz boş</p>
            <span>Alışverişe başlamak için ürünlerimize göz atın!</span>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item, idx) => (
                <div key={idx} className="cart-item">
                  <div className="cart-item-info">
                    <h4 className="cart-item-name">{item.product.name}</h4>
                    <p className="cart-item-price">{item.product.price} TL</p>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button 
                        onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
                        disabled={loading}
                        className="quantity-btn"
                      >
                        -
                      </button>
                      <span className="item-quantity">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
                        disabled={loading}
                        className="quantity-btn"
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={() => onRemoveFromCart(item.productId)}
                      disabled={loading}
                      className="remove-btn"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-summary">
              <div className="cart-total">
                <span className="total-label">Toplam:</span>
                <span className="total-amount">{totalPrice.toFixed(2)} TL</span>
              </div>
              
              <div className="cart-actions">
                <button onClick={onClearCart} className="clear-cart-btn">
                  🗑️ Sepeti Temizle
                </button>
                <button className="checkout-btn">
                  💳 Ödemeye Geç
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Cart; 