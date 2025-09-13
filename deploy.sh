#!/bin/bash

# E-Commerce Deployment Script
# Bu script projeyi shop.acikatolye.com.tr domain'inde çalıştırmak için gerekli adımları yapar

set -e

echo "🚀 E-Commerce Projesi Deployment Başlıyor..."

# Renkli output için
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Değişkenler
PROJECT_DIR="/home/gokhan/aa/ecommerce-AA"
BACKEND_DIR="$PROJECT_DIR/ecommerce-backend"
FRONTEND_DIR="$PROJECT_DIR/ecommerce-frontend"
NGINX_CONFIG="/etc/nginx/sites-available/pm"

echo -e "${YELLOW}📁 Proje Dizini: $PROJECT_DIR${NC}"

# 1. Gerekli dizinleri oluştur
echo -e "${YELLOW}📁 Gerekli dizinleri oluşturuyor...${NC}"
sudo mkdir -p $PROJECT_DIR/logs
sudo mkdir -p $BACKEND_DIR/public/product-images
sudo chown -R gokhan:gokhan $PROJECT_DIR

# 2. Node.js ve npm versiyonlarını kontrol et ve gerekirse güncelle
echo -e "${YELLOW}🔍 Node.js ve npm versiyonlarını kontrol ediyor...${NC}"

# Normal kullanıcının node path'ini al
USER_NODE_PATH=$(su - gokhan -c 'which node')
USER_NPM_PATH=$(su - gokhan -c 'which npm')

echo "Normal kullanıcı node path: $USER_NODE_PATH"
echo "Normal kullanıcı npm path: $USER_NPM_PATH"

# Node.js versiyonunu normal kullanıcı olarak kontrol et
USER_NODE_VERSION=$(su - gokhan -c 'node --version')
echo "Normal kullanıcı node version: $USER_NODE_VERSION"

# Sudo node versiyonu
SUDO_NODE_VERSION=$(node --version 2>/dev/null || echo "yok")
echo "Sudo node version: $SUDO_NODE_VERSION"

# Node.js versiyon kontrolü - normal kullanıcının versiyonunu kullan
NODE_VERSION=$(echo $USER_NODE_VERSION | cut -d'v' -f2 | cut -d'.' -f1)
echo "Çıkarılan major versiyon: $NODE_VERSION"
echo "Kontrol ediliyor: $NODE_VERSION < 18 ?"

if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js versiyonu çok eski (v$NODE_VERSION). En az v18 gerekli.${NC}"
    echo -e "${YELLOW}🔧 Node.js güncelleniyor (NVM ile)...${NC}"
    
    # NVM'yi normal kullanıcı için kur
    su - gokhan -c 'curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash'
    
    # NVM'yi aktifleştir ve Node.js 18'i kur
    su - gokhan -c 'export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" && nvm install 18 && nvm use 18 && nvm alias default 18'
    
    echo -e "${GREEN}✅ Node.js güncellendi!${NC}"
    su - gokhan -c 'export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" && node --version'
    su - gokhan -c 'export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" && npm --version'
else
    echo -e "${GREEN}✅ Node.js versiyonu uygun (v$NODE_VERSION)${NC}"
fi

# npm cache'ini temizle
echo -e "${YELLOW}🧹 npm cache temizleniyor...${NC}"
su - gokhan -c 'export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" && npm cache clean --force'

# 3. Backend dependencies'leri kur
echo -e "${YELLOW}📦 Backend dependencies'leri kuruluyor...${NC}"
cd $BACKEND_DIR

# Backend için node_modules'i sadece gerekirse temizle
if [ ! -d "node_modules" ] || [ ! -f "package-lock.json" ]; then
    echo -e "${YELLOW}🧹 Backend node_modules eksik, yeniden kuruluyor...${NC}"
    rm -rf node_modules 2>/dev/null || true
    rm -f package-lock.json 2>/dev/null || true
    
    # Backend dependencies'leri normal kullanıcı olarak kur
    su - gokhan -c "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \\. \"\$NVM_DIR/nvm.sh\" && cd $BACKEND_DIR && npm install --production"
else
    echo -e "${GREEN}✅ Backend node_modules mevcut, atlaniyor...${NC}"
fi

# 4. Frontend dependencies'leri kur ve build et
echo -e "${YELLOW}📦 Frontend dependencies'leri kontrol ediliyor...${NC}"
cd $FRONTEND_DIR

# Frontend için node_modules ve build'i sadece gerekirse yap
if [ ! -d "node_modules" ] || [ ! -f "package-lock.json" ]; then
    echo -e "${YELLOW}🧹 Frontend node_modules eksik, yeniden kuruluyor...${NC}"
    rm -rf node_modules 2>/dev/null || true
    rm -f package-lock.json 2>/dev/null || true
    
    # Frontend dependencies'leri normal kullanıcı olarak kur
    echo -e "${YELLOW}📦 Frontend npm install çalıştırılıyor...${NC}"
    su - gokhan -c "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \\. \"\$NVM_DIR/nvm.sh\" && cd $FRONTEND_DIR && npm install"
    
    # Frontend build et
    echo -e "${YELLOW}🏗️ Frontend build ediliyor...${NC}"
    su - gokhan -c "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \\. \"\$NVM_DIR/nvm.sh\" && cd $FRONTEND_DIR && npm run build"
elif [ ! -d ".next" ]; then
    echo -e "${YELLOW}🏗️ Frontend build eksik, build ediliyor...${NC}"
    su - gokhan -c "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \\. \"\$NVM_DIR/nvm.sh\" && cd $FRONTEND_DIR && npm run build"
else
    echo -e "${GREEN}✅ Frontend hazır (node_modules ve build mevcut), atlaniyor...${NC}"
fi

# 5. MongoDB servisini kontrol et ve başlat
echo -e "${YELLOW}🍃 MongoDB servisini kontrol ediyor...${NC}"

# MongoDB'nin kurulu olup olmadığını kontrol et
if systemctl is-active --quiet mongod 2>/dev/null; then
    echo -e "${GREEN}MongoDB zaten çalışıyor ✓${NC}"
elif command -v mongod &> /dev/null; then
    echo -e "${YELLOW}MongoDB kurulu ama çalışmıyor, başlatılıyor...${NC}"
    sudo systemctl start mongod
    sudo systemctl enable mongod
    echo -e "${GREEN}MongoDB başlatıldı ✓${NC}"
else
    echo -e "${RED}MongoDB bulunamadı! Kurulum gerekli.${NC}"
    echo -e "${YELLOW}MongoDB kuruluyor (Manuel binary kurulum)...${NC}"
    
    # MongoDB 7.0 binary'sini indir ve kur
    cd /tmp
    wget -q https://fastdl.mongodb.org/linux/mongodb-linux-x86_64-ubuntu2004-7.0.2.tgz
    tar -xzf mongodb-linux-x86_64-ubuntu2004-7.0.2.tgz
    
    # MongoDB binary'lerini sistem dizinine kopyala
    sudo cp mongodb-linux-x86_64-ubuntu2004-7.0.2/bin/* /usr/local/bin/
    
    # MongoDB kullanıcısı ve dizinleri oluştur
    sudo useradd -r -s /bin/false mongodb || true
    sudo mkdir -p /var/lib/mongodb
    sudo mkdir -p /var/log/mongodb
    sudo chown mongodb:mongodb /var/lib/mongodb
    sudo chown mongodb:mongodb /var/log/mongodb
    
    # MongoDB config dosyası oluştur
    sudo bash -c 'cat > /etc/mongod.conf << EOF
systemLog:
  destination: file
  path: /var/log/mongodb/mongod.log
  logAppend: true
storage:
  dbPath: /var/lib/mongodb
net:
  port: 27017
  bindIp: 127.0.0.1
processManagement:
  timeZoneInfo: /usr/share/zoneinfo
EOF'
    
    # MongoDB systemd service dosyası oluştur
    sudo bash -c 'cat > /etc/systemd/system/mongod.service << EOF
[Unit]
Description=MongoDB Database Server
Documentation=https://docs.mongodb.org/manual
After=network-online.target
Wants=network-online.target

[Service]
User=mongodb
Group=mongodb
ExecStart=/usr/local/bin/mongod --config /etc/mongod.conf
PIDFile=/var/lib/mongodb/mongod.lock
LimitFSIZE=infinity
LimitCPU=infinity
LimitAS=infinity
LimitNOFILE=64000
LimitNPROC=64000
LimitMEMLOCK=infinity
TasksMax=infinity
TasksAccounting=false
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF'
    
    # Systemd'yi yenile ve MongoDB'yi başlat
    sudo systemctl daemon-reload
    sudo systemctl start mongod
    sudo systemctl enable mongod
    
    echo -e "${GREEN}MongoDB manuel olarak kuruldu ve başlatıldı ✓${NC}"
    echo -e "${YELLOW}MongoDB bağlantı bilgisi: mongodb://localhost:27017/ecommerce${NC}"
    
    # 10 saniye bekle MongoDB'nin başlaması için
    echo -e "${YELLOW}MongoDB'nin başlaması bekleniyor...${NC}"
    sleep 10
fi

# 6. PM2'yi kur (global olarak)
echo -e "${YELLOW}📦 PM2 kuruluyor...${NC}"
su - gokhan -c 'export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" && npm install -g pm2'

# 7. Environment dosyalarını hazırla
echo -e "${YELLOW}⚙️ Environment dosyaları hazırlanıyor...${NC}"

# Backend .env dosyası
cd $PROJECT_DIR
if [ ! -f "$BACKEND_DIR/.env" ]; then
    echo -e "${RED}UYARI: Backend .env dosyası bulunamadı!${NC}"
    echo -e "${YELLOW}Backend için örnek .env dosyası oluşturuluyor...${NC}"
    
    cat > "$BACKEND_DIR/.env" << 'EOF'
NODE_ENV=production
PORT=8889
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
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
EOF

    echo -e "${GREEN}Backend .env dosyası oluşturuldu ✓${NC}"
    echo -e "${RED}ÖNEMLİ: Gerçek değerleri doldurmayı unutmayın!${NC}"
fi

# Frontend .env.local dosyası
if [ ! -f "$FRONTEND_DIR/.env.local" ]; then
    echo -e "${YELLOW}Frontend için .env.local dosyası oluşturuluyor...${NC}"
    
    cat > "$FRONTEND_DIR/.env.local" << 'EOF'
# API Configuration
NEXT_PUBLIC_API_BASE_URL=https://shop.acikatolye.com.tr/api
API_BASE_URL=https://shop.acikatolye.com.tr/api

# Base URLs
NEXT_PUBLIC_NEXT_BASE_URL=https://shop.acikatolye.com.tr

# Currency and Display Settings
NEXT_PUBLIC_CURRENCY_SYMBOL=₺
NEXT_PUBLIC_PHONE_NUMBER=05306070166

# Shipping & Discount Configuration (must match backend values)
NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD=500
NEXT_PUBLIC_FREE_ROSE_THRESHOLD=300
NEXT_PUBLIC_FREE_MYSTERY_GIFT_THRESHOLD=800
NEXT_PUBLIC_DISCOUNT_MID_THRESHOLD=600
NEXT_PUBLIC_DISCOUNT_LAST_THRESHOLD=1000
NEXT_PUBLIC_MID_THRESHOLD_DISCOUNT_AMOUNT=50
NEXT_PUBLIC_LAST_THRESHOLD_DISCOUNT_AMOUNT=100
NEXT_PUBLIC_SHIPPING_COST=30

# Marketing & Analytics
NEXT_PUBLIC_META_PIXEL_ID=your_meta_pixel_id
NEXT_PUBLIC_KLAVIYO_PUBLIC_KEY=your_klaviyo_public_key

# Payment Configuration (Server-side only - no NEXT_PUBLIC)
MERCHANT_ID=your_merchant_id
MERCHANT_KEY=your_merchant_key
MERCHANT_SALT=your_merchant_salt
MERCHANT_OK_URL=https://shop.acikatolye.com.tr/odeme-basarili
MERCHANT_FAIL_URL=https://shop.acikatolye.com.tr/odeme-basarisiz
QNB_OK_URL=https://shop.acikatolye.com.tr/odeme-basarili

# Cargo Integration
BASIT_KARGO_TOKEN=your_basit_kargo_token

# Test Mode (0 for production, 1 for test)
TEST_MODE=0

# Marketing Integrations
CONVERSION_API_TOKEN=your_conversion_api_token
KLAVIYO_PRIVATE_KEY=your_klaviyo_private_key

# System
NODE_ENV=production
UNDER_MAINTENANCE=0

# Domain Settings
ALLOWED_DOMAIN=shop.acikatolye.com.tr
EOF

    echo -e "${GREEN}Frontend .env.local dosyası oluşturuldu ✓${NC}"
    echo -e "${RED}ÖNEMLİ: Gerçek değerleri doldurmayı unutmayın!${NC}"
fi

# 8. PM2 ile servisleri başlat
echo -e "${YELLOW}🔄 PM2 ile servisler başlatılıyor...${NC}"
cd $PROJECT_DIR
su - gokhan -c "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \\. \"\$NVM_DIR/nvm.sh\" && cd $PROJECT_DIR && pm2 delete all 2>/dev/null || true"  # Mevcut servisleri durdur
su - gokhan -c "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \\. \"\$NVM_DIR/nvm.sh\" && cd $PROJECT_DIR && pm2 start ecosystem.config.js --env production"
su - gokhan -c "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \\. \"\$NVM_DIR/nvm.sh\" && pm2 save"
su - gokhan -c "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \\. \"\$NVM_DIR/nvm.sh\" && pm2 startup"

# 9. Nginx konfigürasyonunu güncelle
echo -e "${YELLOW}🌐 Nginx konfigürasyonu güncelleniyor...${NC}"

# Nginx konfigürasyonunu backup al
sudo cp $NGINX_CONFIG $NGINX_CONFIG.backup.$(date +%Y%m%d_%H%M%S)

# Shop konfigürasyonunu ekle
echo -e "${YELLOW}Shop.acikatolye.com.tr konfigürasyonu ekleniyor...${NC}"

# Yeni upstream ekle
sudo bash -c "cat > /tmp/shop_upstream.conf << 'EOF'
upstream shop {
    server 127.0.0.1:3003;  # Frontend Next.js
}

upstream shop_api {
    server 127.0.0.1:8889;  # Backend Express.js
}
EOF"

# Mevcut nginx dosyasının başına upstream'leri ekle
sudo bash -c "cat /tmp/shop_upstream.conf $NGINX_CONFIG > /tmp/new_nginx_config"

# Shop server konfigürasyonu
sudo bash -c "cat >> /tmp/new_nginx_config << 'EOF'

# Shop E-Commerce Configuration
server {
    server_name shop.acikatolye.com.tr www.shop.acikatolye.com.tr;
    
    # Frontend (Next.js) için root location
    location / {
        proxy_pass http://shop;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
        proxy_redirect off;
    }
    
    # Backend API için
    location /api/ {
        proxy_pass http://shop_api;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
        proxy_redirect off;
    }
    
    # Statik dosyalar için
    location /api/product-images/ {
        proxy_pass http://shop_api;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/shop.acikatolye.com.tr/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/shop.acikatolye.com.tr/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot
}
EOF"

# Nginx konfigürasyonunu güncelle
sudo cp /tmp/new_nginx_config $NGINX_CONFIG

# 10. Nginx'i test et ve yeniden başlat
echo -e "${YELLOW}🔧 Nginx konfigürasyonu test ediliyor...${NC}"
if sudo nginx -t; then
    echo -e "${GREEN}Nginx konfigürasyonu geçerli ✓${NC}"
    sudo systemctl reload nginx
    echo -e "${GREEN}Nginx yeniden yüklendi ✓${NC}"
else
    echo -e "${RED}Nginx konfigürasyonu hatalı! Backup geri yükleniyor...${NC}"
    sudo cp $NGINX_CONFIG.backup.$(date +%Y%m%d_%H%M%S) $NGINX_CONFIG
    sudo systemctl reload nginx
    exit 1
fi

# 11. Environment dosyası izinlerini güvenli yap
echo -e "${YELLOW}🔒 Environment dosyalarının izinleri güvenli hale getiriliyor...${NC}"
chmod 600 $BACKEND_DIR/.env
chmod 600 $FRONTEND_DIR/.env.local
chown gokhan:gokhan $BACKEND_DIR/.env
chown gokhan:gokhan $FRONTEND_DIR/.env.local

# 12. Firewall kurallarını kontrol et
echo -e "${YELLOW}🔥 Firewall kuralları kontrol ediliyor...${NC}"
sudo ufw status

# 13. Servis durumlarını kontrol et
echo -e "${YELLOW}📊 Servis durumları kontrol ediliyor...${NC}"
echo -e "${GREEN}PM2 Processes:${NC}"
su - gokhan -c "export NVM_DIR=\"\$HOME/.nvm\" && [ -s \"\$NVM_DIR/nvm.sh\" ] && \\. \"\$NVM_DIR/nvm.sh\" && pm2 list"

echo -e "${GREEN}MongoDB Status:${NC}"
if systemctl is-active --quiet mongod 2>/dev/null; then
    sudo systemctl status mongod --no-pager -l
else
    echo "MongoDB servisi bulunamadı veya çalışmıyor"
fi

echo -e "${GREEN}Nginx Status:${NC}"
sudo systemctl status nginx --no-pager -l

# 14. Test URL'leri
echo -e "\n${GREEN}🎉 Deployment tamamlandı!${NC}"
echo -e "\n${YELLOW}Test URL'leri:${NC}"
echo -e "🌐 Frontend: https://shop.acikatolye.com.tr"
echo -e "🔧 Backend API: https://shop.acikatolye.com.tr/api/products"
echo -e "📱 Health Check: https://shop.acikatolye.com.tr/api/auth/user"

echo -e "\n${YELLOW}Log dosyalarını takip etmek için:${NC}"
echo -e "📝 pm2 logs"
echo -e "📝 tail -f /home/gokhan/aa/ecommerce-AA/logs/backend.log"
echo -e "📝 tail -f /home/gokhan/aa/ecommerce-AA/logs/frontend.log"

echo -e "\n${RED}ÖNEMLİ NOTLAR:${NC}"
echo -e "1. 🔑 $BACKEND_DIR/.env dosyasını gerçek değerlerle doldurun"
echo -e "2. 🔑 $FRONTEND_DIR/.env.local dosyasını gerçek değerlerle doldurun"
echo -e "3. 🔒 JWT_SECRET'ı güvenli bir değerle değiştirin"
echo -e "4. 💳 Ödeme ve API anahtarlarını gerçek değerlerle doldurun"
echo -e "5. 📧 Email ayarlarını yapın"
echo -e "6. 🛒 MongoDB'de gerekli verileri import edin"
echo -e "7. 🎨 Frontend'i yeniden build edin: cd $FRONTEND_DIR && npm run build"

echo -e "\n${GREEN}✅ Deployment scripti tamamlandı!${NC}" 