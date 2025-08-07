import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import CartPage from './pages/CartPage';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  const API_BASE = 'http://localhost:5231';

  useEffect(() => {
    // Login durumunu kontrol et
    const loginStatus = localStorage.getItem('isLoggedIn');
    const userData = localStorage.getItem('user');
    
    if (loginStatus === 'true' && userData) {
      setIsLoggedIn(true);
      const userObj = JSON.parse(userData);
      setUser(userObj);
      
      // Kullanıcının sepetini çek
      fetchUserCart(userObj.id);
    }
    setIsLoading(false);

    // Ürünleri çek
    axios.get(`${API_BASE}/products`)
      .then(res => setProducts(res.data))
      .catch(err => console.error('Ürünleri çekerken hata:', err));
  }, []);

  useEffect(() => {
    // Sepet sayısını hesapla (toplam ürün sayısı)
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(totalItems);
  }, [cart]);

  const fetchUserCart = (userId) => {
    if (!userId) return;
    
    axios.get(`${API_BASE}/api/cart/${userId}`)
      .then(res => setCart(res.data))
      .catch(err => console.error('Sepeti çekerken hata:', err));
  };

  const handleProductAdded = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  const addToCart = (product) => {
    if (!user) return;
    
    const cartData = {
      userId: user.id,
      productId: product.id,
      quantity: 1
    };
    
    axios.post(`${API_BASE}/api/cart`, cartData)
      .then(() => fetchUserCart(user.id))
      .catch(err => console.error('Sepete eklerken hata:', err));
  };

  const clearCart = () => {
    if (!user) return;
    
    axios.delete(`${API_BASE}/api/cart/${user.id}`)
      .then(() => setCart([]))
      .catch(err => console.error('Sepeti temizlerken hata:', err));
  };

  const totalPrice = cart.reduce((sum, item) => sum + (parseFloat(item.product.price) * item.quantity), 0);

  // Login durumu değiştiğinde navbar'ı güncelle
  const handleLoginStatusChange = (status) => {
    setIsLoggedIn(status);
    if (status) {
      const userData = localStorage.getItem('user');
      if (userData) {
        const userObj = JSON.parse(userData);
        setUser(userObj);
        fetchUserCart(userObj.id);
      }
    } else {
      setUser(null);
      setCart([]);
      setCartCount(0);
    }
  };

  if (isLoading) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <Router>
      <div className="app">
        <Navbar cartCount={cartCount} isLoggedIn={isLoggedIn} onLoginStatusChange={handleLoginStatusChange} />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={
              isLoggedIn ? <Home products={products} onAddToCart={addToCart} /> : <Navigate to="/login" />
            } />
            <Route path="/products" element={
              isLoggedIn ? <Products products={products} onAddToCart={addToCart} /> : <Navigate to="/login" />
            } />
            <Route path="/cart" element={
              isLoggedIn ? <CartPage cart={cart} onClearCart={clearCart} totalPrice={totalPrice} user={user} /> : <Navigate to="/login" />
            } />
            <Route path="/admin" element={
              isLoggedIn ? <Admin products={products} onProductAdded={handleProductAdded} onAddToCart={addToCart} /> : <Navigate to="/login" />
            } />
            <Route path="/profile" element={
              isLoggedIn ? <Profile /> : <Navigate to="/login" />
            } />
            <Route path="/login" element={
              isLoggedIn ? <Navigate to="/" /> : <Login onLoginSuccess={() => handleLoginStatusChange(true)} />
            } />
            <Route path="/register" element={
              isLoggedIn ? <Navigate to="/" /> : <Register />
            } />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
