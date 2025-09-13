const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:8888/api"
const MERCHANT_ID = process.env.MERCHANT_ID || ""
const MERCHANT_KEY = process.env.MERCHANT_KEY || ""
const MERCHANT_SALT = process.env.MERCHANT_SALT || ""
const MERCHANT_OK_URL = process.env.MERCHANT_OK_URL || ""
const MERCHANT_FAIL_URL = process.env.MERCHANT_FAIL_URL || ""
const QNB_OK_URL = process.env.QNB_OK_URL || ""
const BASIT_KARGO_TOKEN = process.env.BASIT_KARGO_TOKEN || ""
const TEST_MODE = Number(process.env.TEST_MODE)
const CONVERSION_API_TOKEN = process.env.CONVERSION_API_TOKEN || ""
const NODE_ENV = process.env.NODE_ENV || "development"
const UNDER_MAINTENANCE = Number(process.env.UNDER_MAINTENANCE) || 0
const KLAVIYO_PRIVATE_KEY = process.env.KLAVIYO_PRIVATE_KEY || ""

export { 
    API_BASE_URL,
    MERCHANT_ID,
    MERCHANT_KEY,
    MERCHANT_SALT,
    MERCHANT_OK_URL,
    MERCHANT_FAIL_URL,
    BASIT_KARGO_TOKEN,
    TEST_MODE,
    CONVERSION_API_TOKEN,
    NODE_ENV,
    QNB_OK_URL,
    UNDER_MAINTENANCE,
    KLAVIYO_PRIVATE_KEY,
}