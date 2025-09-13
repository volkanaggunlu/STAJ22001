// Production Environment Configuration
module.exports = {
  NODE_ENV: 'production',
  PORT: 8889,
  
  // Database
  MONGO_URI: 'mongodb://localhost:27017/ecommerce',
  
  // JWT Configuration
  JWT_SECRET: 'your_jwt_secret_here_change_in_production',
  
  // Image Storage
  IMAGE_STORAGE_PATH: './public/product-images',
  
  // Test Mode (0 for production, 1 for test)
  TEST_MODE: 0,
  
  // Shipping & Discount Configuration
  FREE_SHIPPING_THRESHOLD: 500,
  FREE_ROSE_THRESHOLD: 300,
  FREE_MYSTERY_GIFT_THRESHOLD: 800,
  DISCOUNT_MID_THRESHOLD: 600,
  DISCOUNT_LAST_THRESHOLD: 1000,
  MID_THRESHOLD_DISCOUNT_AMOUNT: 50,
  LAST_THRESHOLD_DISCOUNT_AMOUNT: 100,
  SHIPPING_COST: 30,
  
  // Tax
  KDV: 18,
  
  // Base URLs
  API_BASE_URL: 'https://shop.acikatolye.com.tr/api',
  BASE_URL: 'https://shop.acikatolye.com.tr',
  
  // Timezone
  TIMEZONE_OFFSET: '+03:00',
  
  // Cargo Integration (sunucuda doldurulacak)
  BASIT_KARGO_TOKEN: 'your_basit_kargo_token',
  
  // Payment Configuration (sunucuda doldurulacak)
  MERCHANT_ID: 'your_merchant_id',
  MERCHANT_SALT: 'your_merchant_salt',
  MERCHANT_KEY: 'your_merchant_key',
  
  // StockMount API (sunucuda doldurulacak)
  STOCKMOUNT_API_URL: 'https://api.stockmount.com',
  STOCKMOUNT_API_KEY: 'your_api_key',
  STOCKMOUNT_API_PASSWORD: 'your_api_password',
  STOCKMOUNT_STORE_ID: 'your_store_id',
  
  // Email Configuration (sunucuda doldurulacak)
  GOOGLE_PURCHASE_CONFIRMATION_EMAIL: 'your_email@gmail.com',
  GOOGLE_PURCHASE_CONFIRMATION_EMAIL_APP_KEY: 'your_app_key',
  
  // Klaviyo Integration (sunucuda doldurulacak)
  KLAVIYO_PRIVATE_API_KEY: 'your_klaviyo_key',
  
  // Kolaybi Integration (sunucuda doldurulacak)
  KOLAYBI_CHANNEL: 'your_channel',
  KOLAYBI_API_KEY: 'your_kolaybi_key'
}; 