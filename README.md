🛒 Elektronik & Hobi E-Ticaret Platformu
Modern elektronik komponent, mini robot, hazır kart, 3D baskı ve hobi ürünleri satışı için geliştirilen, ölçeklenebilir ve modüler e-ticaret platformu.

🚀 Proje Hakkında
Bu proje, hem son kullanıcıya hem de B2B müşterilere hitap eden, modern teknolojilerle geliştirilmiş bir e-ticaret altyapısı sunar. Kategori sistemi, ürün yönetimi, ödeme, kargo, stok ve kampanya entegrasyonları ile tam kapsamlıdır.

# Dizin Yapısı
```
ecommerce-AA/
├── ecommerce-backend/
├── ecommerce-frontend/
├── deploy.sh
├── ecosystem.config.js
├── package-lock.json
├── README.md
```
🧩 Teknik Stack
Frontend: Next.js 14, TypeScript, Tailwind CSS, Radix UI
Backend: Node.js, Express.js, MongoDB (Mongoose)
Authentication: JWT + bcryptjs
File Upload: Multer + Sharp
Testing: Jest, Supertest
Containerization: Docker, Docker Compose
DevOps: PM2, Nginx, Certbot SSL

📦 Özellikler
🔐 JWT tabanlı kullanıcı yönetimi
🛒 Gelişmiş ürün, sepet ve sipariş yönetimi
💸 İndirim ve kampanya sistemleri
✉️ E-posta bildirimleri ve Klaviyo entegrasyonu
🚚 Kargo ve stok yönetimi (StockMount, Basit Kargo, KolayBi)
📦 3D baskı ve maker ürünleri için özel kategori sistemi
⭐ Ürün değerlendirme ve yorum sistemi
📊 Admin paneli ve gelişmiş raporlama
🛠️ Responsive ve modern kullanıcı arayüzü

⚡ Hızlı Başlangıç
Gereksinimler
Node.js v18+
npm
MongoDB (manuel kurulumda)


# Kurulum
MongoDB'yi kurun ve başlatın
Backend ve frontend için bağımlılıkları yükleyin
.env dosyalarını doldurun
PM2 ile servisleri başlatın
Detaylı kurulum ve deployment adımları için DEPLOYMENT.md ve QUICKSTART.md dosyalarını inceleyin.

🌐 Erişim
Frontend: http://localhost:3000
Backend API: http://localhost:8888

🔑 Environment Variables
Her iki uygulama için de .env dosyalarını doldurmanız gerekmektedir. Örnekler ilgili dizinlerde mevcuttur.


🛠️ Katkı ve Geliştirme
Fork'layın
Yeni bir branch oluşturun (git checkout -b feature/ozellik)
Değişikliklerinizi commit edin
Branch'inizi push edin
Pull Request oluşturun

📞 Destek
GitHub Issues üzerinden bildirimde bulunun
Log dosyalarını ve dokümantasyonu kontrol edin

📚 Ekstra Dokümantasyon
CATEGORIES.md: Kategori sistemi ve etiketler
jobs.md: Dönüşüm ve geliştirme yol haritası
DEPLOYMENT.md: Sunucuya kurulum ve canlıya alma rehberi
QUICKSTART.md: Hızlı backend başlatma rehberi
