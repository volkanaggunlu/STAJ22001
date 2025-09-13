# E-Commerce Backend API

Modern Node.js ve Express.js tabanlı e-ticaret backend API'si. MongoDB veritabanı, JWT authentication, ödeme entegrasyonları ve kapsamlı e-ticaret özellikleri içerir.

## 🏗️ Teknik Stack

- **Backend**: Node.js, Express.js
- **Veritabanı**: MongoDB (Mongoose ODM)
- **Authentication**: JWT + bcryptjs
- **File Upload**: Multer + Sharp
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Winston + Morgan
- **Testing**: Jest + Supertest
- **Development**: Nodemon
- **Containerization**: Docker + Docker Compose

## 📋 Özellikler

- 🔐 JWT tabanlı authentication sistemi
- 🛍️ Gelişmiş ürün yönetimi (simple, variant, bundle)
- 🛒 Shopping cart sistemi
- 📦 Sipariş yönetimi ve takibi
- 💰 Kupon ve indirim sistemi
- ⭐ Ürün değerlendirme sistemi
- 📧 Email notification sistemi
- 🚚 Kargo entegrasyonu (Basit Kargo)
- 📊 Stok yönetimi (StockMount entegrasyonu)
- 💳 Ödeme sistemi entegrasyonu
- 📱 Klaviyo email marketing entegrasyonu

## 🚀 Kurulum ve Çalıştırma

### Ön Gereksinimler

Aşağıdaki yazılımlar sisteminizde kurulu olmalıdır:

- **Node.js** (v18 veya üzeri)
- **npm** (Node.js ile birlikte gelir)
- **Docker** ve **Docker Compose** (önerilen yöntem)

### Yöntem 1: Docker ile Çalıştırma (Önerilen)

Bu yöntem tüm servisleri (Node.js, MongoDB, Mongo Express) otomatik olarak ayağa kaldırır.

#### 1. Projeyi klonlayın:
```bash
git clone <repository-url>
cd ecommerce-backend
```

#### 2. Environment dosyasını kontrol edin:
```bash
# .env dosyasının var olduğundan emin olun
ls -la .env
```

#### 3. Docker servisleri başlatın:
```bash
# Docker izni yoksa sudo ile çalıştırın
sudo docker-compose up -d

# Veya Docker izniniz varsa
docker-compose up -d
```

#### 4. Servislerin durumunu kontrol edin:
```bash
sudo docker-compose ps
```

#### 5. API'yi test edin:
```bash
curl http://localhost:8888/api/products
```

### Yöntem 2: Manuel Kurulum

MongoDB'yi ayrı olarak kurmanız gerekir.

#### 1. Dependencies'leri kurun:
```bash
npm install
```

#### 2. MongoDB'yi kurun ve başlatın:
```bash
# Ubuntu/Debian için
sudo apt-get install mongodb

# macOS için (Homebrew)
brew install mongodb/brew/mongodb-community

# MongoDB'yi başlatın
sudo systemctl start mongod
```

#### 3. Environment dosyasını düzenleyin:
```bash
# .env dosyasında MONGO_URI'yi local MongoDB'ye göre ayarlayın
MONGO_URI=mongodb://localhost:27017/ecommerce
```

#### 4. Uygulamayı başlatın:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## 🌐 Erişim URL'leri

### Docker ile çalıştırıyorsanız:
- **Backend API**: http://localhost:8888
- **MongoDB**: localhost:27017
- **Mongo Express (Database UI)**: http://localhost:34366

### Mongo Express Giriş Bilgileri:
- **Kullanıcı**: `Ahtapot#Ayhan`
- **Şifre**: `Tursuhan!434!Tursunaz`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Kullanıcı kaydı
- `POST /api/auth/login` - Kullanıcı girişi
- `GET /api/auth/user` - Kullanıcı bilgileri

### Products
- `GET /api/products` - Tüm ürünler
- `GET /api/products/:slug` - Ürün detayı
- `POST /api/products` - Ürün oluştur (Admin)
- `PUT /api/products/:id` - Ürün güncelle (Admin)
- `DELETE /api/products/:id` - Ürün sil (Admin)

### Cart
- `GET /api/cart` - Sepet bilgileri
- `POST /api/cart/add` - Sepete ürün ekle
- `PUT /api/cart/update` - Sepet güncelle
- `DELETE /api/cart/remove` - Sepetten ürün çıkar

### Orders
- `GET /api/order` - Siparişleri listele
- `POST /api/order` - Sipariş oluştur
- `GET /api/order/:id` - Sipariş detayı
- `PUT /api/order/:id/status` - Sipariş durumu güncelle (Admin)

### Reviews
- `GET /api/review/:productId` - Ürün yorumları
- `POST /api/review` - Yorum ekle
- `PUT /api/review/:id` - Yorum güncelle
- `DELETE /api/review/:id` - Yorum sil

## 🧪 Testing

### Testleri çalıştırma:
```bash
npm test
```

### Test coverage raporu:
```bash
npm run test:coverage
```

## 🛠️ Development

### Development mode'da çalıştırma:
```bash
npm run dev
```

### Log'ları izleme (Docker):
```bash
# Tüm servislerin log'ları
sudo docker-compose logs -f

# Sadece Node.js log'ları
sudo docker-compose logs -f node
```

### Veritabanını sıfırlama:
```bash
# Docker volume'lerini sil (veritabanı sıfırlanır)
sudo docker-compose down -v
sudo docker-compose up -d
```

## 🔧 Configuration

### Environment Variables (.env)

Proje çalışması için aşağıdaki environment variable'ları ayarlanmalıdır:

```env
# Temel Ayarlar
NODE_ENV=development
PORT=8888
JWT_SECRET=your_jwt_secret_here

# Database
MONGO_URI=mongodb://root:example@mongo:27017/ecommerce?authSource=admin

# Image Storage
IMAGE_STORAGE_PATH=./public/product-images

# Test Mode
TEST_MODE=1

# E-ticaret Ayarları
FREE_SHIPPING_THRESHOLD=500
FREE_ROSE_THRESHOLD=300
FREE_MYSTERY_GIFT_THRESHOLD=400
DISCOUNT_MID_THRESHOLD=200
DISCOUNT_LAST_THRESHOLD=300
MID_THRESHOLD_DISCOUNT_AMOUNT=50
LAST_THRESHOLD_DISCOUNT_AMOUNT=75
SHIPPING_COST=50
KDV=18

# Payment Integration
MERCHANT_ID=your_merchant_id
MERCHANT_SALT=your_merchant_salt
MERCHANT_KEY=your_merchant_key

# StockMount Integration
STOCKMOUNT_API_URL=your_stockmount_api_url
STOCKMOUNT_API_KEY=your_api_key
STOCKMOUNT_API_PASSWORD=your_api_password
STOCKMOUNT_STORE_ID=your_store_id

# Email Configuration
GOOGLE_PURCHASE_CONFIRMATION_EMAIL=your_email@gmail.com
GOOGLE_PURCHASE_CONFIRMATION_EMAIL_APP_KEY=your_app_key

# URLs
API_BASE_URL=http://localhost:8888
BASE_URL=http://localhost:3000

# Timezone
TIMEZONE_OFFSET=+03:00

# Marketing Integrations
KLAVIYO_PRIVATE_API_KEY=your_klaviyo_key
KOLAYBI_CHANNEL=your_channel
KOLAYBI_API_KEY=your_kolaybi_key

# Shipping
BASIT_KARGO_TOKEN=your_cargo_token
```

## 🗂️ Proje Yapısı

```
src/
├── app.js              # Ana uygulama dosyası
├── config/             # Konfigürasyon dosyaları
│   └── environment.js  # Environment variables
├── controllers/        # Business logic
│   ├── auth.js
│   ├── product.js
│   ├── cart.js
│   ├── order.js
│   └── ...
├── models/             # MongoDB schemas
│   ├── user.js
│   ├── product.js
│   ├── cart.js
│   ├── order.js
│   └── ...
├── routes/             # API routes
│   ├── auth.js
│   ├── product.js
│   ├── cart.js
│   └── ...
├── middleware/         # Custom middleware
│   ├── auth.js
│   ├── authAdmin.js
│   ├── validate.js
│   └── errorHandler.js
├── modules/            # Feature modules
│   ├── email/
│   ├── discount/
│   ├── stockmount/
│   └── ...
├── services/           # External service integrations
├── utils/              # Helper functions
├── validation/         # Input validation
├── logger/             # Logging system
└── errors/             # Custom error classes
```

## 🚨 Troubleshooting

### Docker permission hatası:
```bash
# Docker grubuna kullanıcı ekleyin
sudo usermod -aG docker $USER
# Oturumu yeniden açın veya
newgrp docker
```

### Port zaten kullanımda hatası:
```bash
# Portları kontrol edin
sudo netstat -tulpn | grep :8888
# Süreci sonlandırın
sudo kill -9 <process_id>
```

### MongoDB bağlantı hatası:
```bash
# MongoDB servisini kontrol edin
sudo docker-compose logs mongo
# Veya local MongoDB için
sudo systemctl status mongod
```

### Dependencies hatası:
```bash
# Cache temizleyin ve yeniden kurun
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📚 API Dokümantasyonu

API'yi test etmek için Postman koleksiyonu veya aşağıdaki curl komutlarını kullanabilirsiniz:

### Kullanıcı kaydı:
```bash
curl -X POST http://localhost:8888/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "surname": "User",
    "email": "test@example.com",
    "password": "password123",
    "phone": "+905551234567"
  }'
```

### Ürünleri listele:
```bash
curl http://localhost:8888/api/products
```

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje [ISC] lisansı altında lisanslanmıştır.

## 🆘 Destek

Herhangi bir sorun yaşarsanız:

1. GitHub Issues'da sorun bildirin
2. Dokümantasyonu kontrol edin
3. Log dosyalarını inceleyin

---

**Not**: `.env` dosyası ve `/data` klasörü git'de ignore edilmiştir ve manuel olarak oluşturulmalıdır.