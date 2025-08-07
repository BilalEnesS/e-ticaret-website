import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Profile.css';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }

    const userObj = JSON.parse(userData);
    setUser(userObj);
    setFormData({
      firstName: userObj.firstName || '',
      lastName: userObj.lastName || '',
      email: userObj.email || '',
      phone: userObj.phone || ''
    });
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await axios.put(`http://localhost:5231/api/auth/profile/${user.id}`, formData);
      
      // Kullanıcı bilgilerini güncelle
      const updatedUser = { ...user, ...formData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      
      setSuccess('Profil başarıyla güncellendi!');
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Profil güncellenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
    // Sayfayı yenile
    window.location.reload();
  };

  if (!user) {
    return <div className="loading">Yükleniyor...</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <h1>👤 Profil</h1>
          <p>Hesap bilgilerinizi yönetin</p>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="profile-content">
          <div className="profile-info">
            <div className="avatar-section">
              <div className="avatar">
                {user.firstName && user.lastName 
                  ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
                  : user.username[0].toUpperCase()
                }
              </div>
              <h2>{user.firstName && user.lastName 
                ? `${user.firstName} ${user.lastName}`
                : user.username
              }</h2>
              <p className="username">@{user.username}</p>
            </div>

            <div className="info-grid">
              <div className="info-item">
                <span className="label">Kullanıcı Adı:</span>
                <span className="value">{user.username}</span>
              </div>
              
              <div className="info-item">
                <span className="label">Email:</span>
                <span className="value">{user.email}</span>
              </div>
              
              {user.phone && (
                <div className="info-item">
                  <span className="label">Telefon:</span>
                  <span className="value">{user.phone}</span>
                </div>
              )}
              
              <div className="info-item">
                <span className="label">Kayıt Tarihi:</span>
                <span className="value">
                  {new Date(user.createdAt).toLocaleDateString('tr-TR')}
                </span>
              </div>
              
              {user.lastLoginAt && (
                <div className="info-item">
                  <span className="label">Son Giriş:</span>
                  <span className="value">
                    {new Date(user.lastLoginAt).toLocaleString('tr-TR')}
                  </span>
                </div>
              )}
            </div>
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit} className="edit-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">Ad</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Adınız"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Soyad</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Soyadınız"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email adresiniz"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Telefon</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Telefon numaranız"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn" disabled={loading}>
                  {loading ? 'Kaydediliyor...' : 'Kaydet'}
                </button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setIsEditing(false)}
                >
                  İptal
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-actions">
              <button 
                className="edit-btn"
                onClick={() => setIsEditing(true)}
              >
                Profili Düzenle
              </button>
              <button 
                className="logout-btn"
                onClick={handleLogout}
              >
                Çıkış Yap
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile; 