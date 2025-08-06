import React, { useState } from 'react';
import axios from 'axios';
import './ProductForm.css';

const ProductForm = ({ onProductAdded }) => {
  const [form, setForm] = useState({
    id: '',
    name: '',
    description: '',
    price: '',
    imageUrl: ''
  });

  const API_BASE = 'http://localhost:5231';

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post(`${API_BASE}/products`, form)
      .then(res => {
        onProductAdded(res.data);
        setForm({ id: '', name: '', description: '', price: '', imageUrl: '' });
      })
      .catch(err => console.error('Ürün eklerken hata:', err));
  };

  return (
    <section className="product-form-section">
      <div className="form-container">
        <h2>📦 Satıcı Paneli - Ürün Ekle</h2>
        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label htmlFor="id">Ürün ID</label>
            <input
              id="id"
              name="id"
              type="text"
              placeholder="Ürün ID"
              value={form.id}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="name">Ürün Adı</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Ürün Adı"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Açıklama</label>
            <textarea
              id="description"
              name="description"
              placeholder="Ürün Açıklaması"
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="price">Fiyat (TL)</label>
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              placeholder="Fiyat"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="imageUrl">Görsel URL</label>
            <input
              id="imageUrl"
              name="imageUrl"
              type="url"
              placeholder="Görsel URL"
              value={form.imageUrl}
              onChange={handleChange}
              required
            />
          </div>
          
          <button type="submit" className="submit-btn">
            ➕ Ürün Ekle
          </button>
        </form>
      </div>
    </section>
  );
};

export default ProductForm; 