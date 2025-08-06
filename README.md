# 🛍️ Mini E-Ticaret Projesi

Modern ve kullanıcı dostu bir e-ticaret web uygulaması. React frontend ve .NET Core backend ile geliştirilmiştir.

## 🚀 Özellikler

### Frontend (React)
- ✅ Modern ve responsive tasarım
- ✅ Sayfa yönlendirmeleri (React Router)
- ✅ Ürün listesi ve detayları
- ✅ Sepet yönetimi
- ✅ Admin paneli
- ✅ Navbar ve Footer bileşenleri

### Backend (.NET Core)
- ✅ RESTful API
- ✅ Entity Framework Core
- ✅ PostgreSQL veritabanı
- ✅ Swagger dokümantasyonu
- ✅ CORS yapılandırması

## 📁 Proje Yapısı

```
e-ticaret/
├── frontend/                 # React uygulaması
│   ├── src/
│   │   ├── components/      # Yeniden kullanılabilir bileşenler
│   │   ├── pages/          # Sayfa bileşenleri
│   │   └── ...
│   └── ...
├── backend/                 # .NET Core API
│   └── EcommerceAPI/
│       ├── Controllers/     # API Controller'ları
│       ├── Models/         # Veri modelleri
│       ├── Data/           # DbContext ve migrations
│       └── ...
└── README.md
```

## 🛠️ Kurulum

### Gereksinimler
- Node.js (v16+)
- .NET 8.0 SDK
- PostgreSQL
- Git

### 1. Projeyi Klonlayın
```bash
git clone <repository-url>
cd e-ticaret
```

### 2. Backend Kurulumu
```bash
cd backend/EcommerceAPI

# Veritabanı bağlantı ayarlarını düzenleyin
# appsettings.json dosyasında ConnectionStrings bölümünü güncelleyin

# Migration'ları çalıştırın
dotnet ef database update

# Uygulamayı çalıştırın
dotnet run
```

### 3. Frontend Kurulumu
```bash
cd frontend

# Bağımlılıkları yükleyin
npm install

# Uygulamayı çalıştırın
npm run dev
```

## 🔧 Konfigürasyon

### Veritabanı Ayarları

**Önemli**: Gerçek şifrelerinizi `appsettings.Development.json` dosyasında saklayın. Bu dosya `.gitignore`'da olduğu için GitHub'a yüklenmeyecek.

1. `backend/EcommerceAPI/appsettings.Development.json` dosyasını oluşturun:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=ecommerce_db;Username=postgres;Password=YOUR_ACTUAL_PASSWORD"
  }
}
```

2. `appsettings.json` dosyası sadece örnek değerler içerir ve güvenlidir.

### API Endpoints
- `GET /products` - Tüm ürünleri getir
- `POST /products` - Yeni ürün ekle
- `GET /api/cart` - Sepeti getir
- `POST /api/cart` - Sepete ürün ekle
- `DELETE /api/cart` - Sepeti temizle

## 📱 Kullanım

### Ana Sayfa
- Hero section ile çekici giriş
- Öne çıkan ürünler
- Özellikler bölümü

### Ürünler Sayfası
- Tüm ürünlerin listesi
- Sepete ekleme fonksiyonu

### Sepet Sayfası
- Sepet içeriği görüntüleme
- Sipariş özeti
- Kargo bilgileri

### Admin Paneli
- Ürün ekleme formu
- Mevcut ürünleri görüntüleme
- Yönetim istatistikleri

## 🎨 Tasarım Özellikleri

- **Modern UI/UX**: Gradient arka planlar ve animasyonlar
- **Responsive**: Mobil ve masaüstü uyumlu
- **Bileşen Tabanlı**: Yeniden kullanılabilir bileşenler
- **Sayfa Yönlendirmeleri**: React Router ile SPA deneyimi

## 🔒 Güvenlik

- `.env` dosyaları `.gitignore`'da
- Veritabanı şifreleri güvenli
- CORS yapılandırması
- API güvenliği

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
```

### Backend (Azure/AWS)
```bash
cd backend/EcommerceAPI
dotnet publish -c Release
```

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📞 İletişim

Proje hakkında sorularınız için issue açabilirsiniz.

---

**Not**: Bu proje eğitim amaçlı geliştirilmiştir. Production kullanımı için ek güvenlik önlemleri alınmalıdır. 