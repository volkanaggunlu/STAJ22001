# E-Commerce Proje Kurulum Rehberi - Sunucu

Bu rehber shop.acikatolye.com.tr domain'inde e-commerce projesinin kurulumu için gerekli adımları içerir.

## 📋 Ön Gereksinimler

Sunucuda şunların kurulu olması gerekir:

1. **Node.js** (v18 veya üzeri)
2. **npm** 
3. **MongoDB** 
4. **PM2** (otomatik olarak kurulacak)
5. **Nginx** (zaten kurulu)
6. **Git**

## 🚀 Hızlı Kurulum

### 1. Projeyi Sunucuya Kopyala

```bash
# Sunucuda ana dizine git
cd /home/gokhan/aa

# Mevcut proje varsa backup al
sudo mv ecommerce-AA ecommerce-AA.backup.$(date +%Y%m%d_%H%M%S) 2>/dev/null || true

# Projeyi kopyala (scp, rsync veya git clone kullanabilirsiniz)
# Örnek: scp kullanarak
scp -r /path/to/your/ecommerce-AA gokhan@your-server:/home/gokhan/aa/

# Veya git clone kullanarak
git clone https://github.com/your-repo/ecommerce-AA.git
```

### 2. MongoDB'yi Kontrol Et

```bash
# MongoDB servisini kontrol et
sudo systemctl status mongod

# Eğer kurulu değilse MongoDB'yi kur
sudo apt update
sudo apt install -y mongodb
sudo systemctl start mongod
sudo systemctl enable mongod
```

### 3. Deployment Scriptini Çalıştır

```bash
cd /home/gokhan/aa/ecommerce-AA
chmod +x deploy.sh
sudo ./deploy.sh
```

## ⚙️ Manuel Kurulum Adımları

Eğer otomatik script çalışmazsa manuel olarak şu adımları izleyin:

### 1. Dizin Yapısını Hazırla

```bash
cd /home/gokhan/aa/ecommerce-AA
mkdir -p logs
mkdir -p ecommerce-backend/public/product-images
sudo chown -R gokhan:gokhan /home/gokhan/aa/ecommerce-AA
```

### 2. Backend Environment Dosyasını Oluştur

```bash
cd ecommerce-backend
nano .env
```

`.env` dosyasına şu içeriği ekleyin (gerçek değerlerle doldurun):

```env
NODE_ENV=production
PORT=8889
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this
IMAGE_STORAGE_PATH=./public/product-images
TEST_MODE=0

# Shipping & Discount Configuration
FREE_SHIPPING_THRESHOLD=500
FREE_ROSE_THRESHOLD=300
FREE_MYSTERY_GIFT_THRESHOLD=800
DISCOUNT_MID_THRESHOLD=600
DISCOUNT_LAST_THRESHOLD=1000
MID_THRESHOLD_DISCOUNT_AMOUNT=50
LAST_THRESHOLD_DISCOUNT_AMOUNT=100
SHIPPING_COST=30

# Tax
KDV=18

# Base URLs
API_BASE_URL=https://shop.acikatolye.com.tr/api
BASE_URL=https://shop.acikatolye.com.tr

# Timezone
TIMEZONE_OFFSET=+03:00

# Bu değerleri gerçek değerlerle doldurun:
BASIT_KARGO_TOKEN=your_basit_kargo_token
MERCHANT_ID=your_merchant_id
MERCHANT_SALT=your_merchant_salt
MERCHANT_KEY=your_merchant_key
STOCKMOUNT_API_URL=https://api.stockmount.com
STOCKMOUNT_API_KEY=your_api_key
STOCKMOUNT_API_PASSWORD=your_api_password
STOCKMOUNT_STORE_ID=your_store_id
GOOGLE_PURCHASE_CONFIRMATION_EMAIL=your_email@gmail.com
GOOGLE_PURCHASE_CONFIRMATION_EMAIL_APP_KEY=your_app_key
KLAVIYO_PRIVATE_API_KEY=your_klaviyo_key
KOLAYBI_CHANNEL=your_channel
KOLAYBI_API_KEY=your_kolaybi_key
```

### 3. Dependencies'leri Kur

```bash
# Backend
cd /home/gokhan/aa/ecommerce-AA/ecommerce-backend
npm install --production

# Frontend
cd /home/gokhan/aa/ecommerce-AA/ecommerce-frontend
npm install
npm run build
```

### 4. PM2'yi Kur ve Servisleri Başlat

```bash
# PM2'yi global olarak kur
sudo npm install -g pm2

# Ana dizine git
cd /home/gokhan/aa/ecommerce-AA

# Mevcut servisleri durdur
pm2 delete all 2>/dev/null || true

# Servisleri başlat
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup
```

### 5. Nginx Konfigürasyonunu Güncelle

```bash
# Mevcut konfigürasyonu backup al
sudo cp /etc/nginx/sites-available/pm /etc/nginx/sites-available/pm.backup.$(date +%Y%m%d_%H%M%S)

# Yeni konfigürasyonu ekle
sudo nano /etc/nginx/sites-available/pm
```

Dosyanın en başına şu upstream'leri ekleyin:

```nginx
upstream shop {
    server 127.0.0.1:3003;  # Frontend Next.js
}

upstream shop_api {
    server 127.0.0.1:8889;  # Backend Express.js
}
```

Ve mevcut shop server bloğunu şu şekilde değiştirin:

```nginx
server {
    server_name shop.acikatolye.com.tr www.shop.acikatolye.com.tr;
    
    # Frontend (Next.js) için root location
    location / {
        proxy_pass http://shop;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_redirect off;
    }
    
    # Backend API için
    location /api/ {
        proxy_pass http://shop_api;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_redirect off;
    }
    
    # Statik dosyalar için
    location /api/product-images/ {
        proxy_pass http://shop_api;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/shop.acikatolye.com.tr/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/shop.acikatolye.com.tr/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot
}
```

### 6. Nginx'i Test Et ve Yeniden Başlat

```bash
# Konfigürasyonu test et
sudo nginx -t

# Geçerliyse nginx'i yeniden yükle
sudo systemctl reload nginx
```

## 🔍 Test ve Kontrol

### Servislerin Durumunu Kontrol Et

```bash
# PM2 processes
pm2 list

# MongoDB
sudo systemctl status mongod

# Nginx
sudo systemctl status nginx
```

### API'yi Test Et

```bash
# Backend API test
curl https://shop.acikatolye.com.tr/api/products

# Frontend test
curl https://shop.acikatolye.com.tr

# Health check
curl https://shop.acikatolye.com.tr/api/auth/user
```

### Log'ları İzle

```bash
# PM2 logs
pm2 logs

# Backend logs
tail -f /home/gokhan/aa/ecommerce-AA/logs/backend.log

# Frontend logs
tail -f /home/gokhan/aa/ecommerce-AA/logs/frontend.log

# Nginx logs
sudo tail -f /var/log/nginx/error.log
```

## 🛠️ Sorun Giderme

### Port Çakışması

```bash
# Kullanılan portları kontrol et
sudo netstat -tulpn | grep :3003
sudo netstat -tulpn | grep :8889

# Process'i öldür
sudo kill -9 <process_id>
```

### PM2 Servisleri Yeniden Başlat

```bash
pm2 restart all
# veya
pm2 restart ecommerce-backend
pm2 restart ecommerce-frontend
```

### MongoDB Bağlantı Problemi

```bash
# MongoDB servisini yeniden başlat
sudo systemctl restart mongod

# MongoDB log'larını kontrol et
sudo journalctl -u mongod -f
```

### Nginx Konfigürasyon Hatası

```bash
# Backup'ı geri yükle
sudo cp /etc/nginx/sites-available/pm.backup.YYYYMMDD_HHMMSS /etc/nginx/sites-available/pm
sudo systemctl reload nginx
```

## 📊 İzleme

### PM2 Monitoring

```bash
# PM2 web interface
pm2 web

# PM2 monitoring
pm2 monit
```

### Log Rotation

```bash
# PM2 log rotation
pm2 install pm2-logrotate
```

## 🔒 Güvenlik

### Environment Dosyası İzinleri

```bash
chmod 600 /home/gokhan/aa/ecommerce-AA/ecommerce-backend/.env
chown gokhan:gokhan /home/gokhan/aa/ecommerce-AA/ecommerce-backend/.env
```

### Firewall

```bash
# Gerekli portları aç
sudo ufw allow 80
sudo ufw allow 443
sudo ufw allow ssh
```

## 📞 Yardım

Bu kurulum sırasında sorun yaşarsanız:

1. Log dosyalarını kontrol edin
2. Servis durumlarını kontrol edin  
3. Port çakışmalarını kontrol edin
4. Environment değişkenlerini kontrol edin

---

**🎉 Kurulum tamamlandığında https://shop.acikatolye.com.tr adresinden projenize erişebilirsiniz!** 