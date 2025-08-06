import React from 'react';
import ProductList from '../components/ProductList';
import './Products.css';

const Products = ({ products, onAddToCart }) => {
  return (
    <div className="products-page">
      <div className="products-container">
        <div className="page-header">
          <h1>🛍️ Tüm Ürünler</h1>
          <p>Kategorimizdeki tüm ürünleri keşfedin</p>
        </div>
        <ProductList products={products} onAddToCart={onAddToCart} />
      </div>
    </div>
  );
};

export default Products; 