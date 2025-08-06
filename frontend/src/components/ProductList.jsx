import React from 'react';
import './ProductList.css';

const ProductList = ({ products, onAddToCart }) => {
  return (
    <div className="product-list-container">
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.imageUrl} alt={product.name} />
              <div className="product-overlay">
                <button 
                  onClick={() => onAddToCart(product)}
                  className="add-to-cart-btn"
                >
                  🛒 Sepete Ekle
                </button>
              </div>
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <div className="product-price">
                <span className="price-amount">{product.price} TL</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {products.length === 0 && (
        <div className="no-products">
          <p>Henüz ürün bulunmuyor. İlk ürünü ekleyin!</p>
        </div>
      )}
    </div>
  );
};

export default ProductList; 