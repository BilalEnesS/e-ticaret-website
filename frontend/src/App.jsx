import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import CartPage from './pages/CartPage';
import Admin from './pages/Admin';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);

  const API_BASE = 'http://localhost:5231';

  useEffect(() => {
    // Ürünleri çek
    axios.get(`${API_BASE}/products`)
      .then(res => setProducts(res.data))
      .catch(err => console.error('Ürünleri çekerken hata:', err));

    // Sepeti çek
    fetchCart();
  }, []);

  useEffect(() => {
    setCartCount(cart.length);
  }, [cart]);

  const fetchCart = () => {
    axios.get(`${API_BASE}/api/cart`)
      .then(res => setCart(res.data))
      .catch(err => console.error('Sepeti çekerken hata:', err));
  };

  const handleProductAdded = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  const addToCart = (product) => {
    axios.post(`${API_BASE}/api/cart`, product)
      .then(() => fetchCart())
      .catch(err => console.error('Sepete eklerken hata:', err));
  };

  const clearCart = () => {
    axios.delete(`${API_BASE}/api/cart`)
      .then(() => setCart([]))
      .catch(err => console.error('Sepeti temizlerken hata:', err));
  };

  const totalPrice = cart.reduce((sum, p) => sum + parseFloat(p.price), 0);

  return (
    <Router>
      <div className="app">
        <Navbar cartCount={cartCount} />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home products={products} onAddToCart={addToCart} />} />
            <Route path="/products" element={<Products products={products} onAddToCart={addToCart} />} />
            <Route path="/cart" element={<CartPage cart={cart} onClearCart={clearCart} totalPrice={totalPrice} />} />
            <Route path="/admin" element={<Admin products={products} onProductAdded={handleProductAdded} onAddToCart={addToCart} />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
