import { MERCHANT_FAIL_URL, QNB_OK_URL } from '@/lib/server-constants'
import crypto from 'crypto'

export default function PaymentPage() {
    const MbrId = "5" // Kurum Kodu
    const MerchantID = "016800000013490" // Üye işyeri numarası
    const MerchantPass = "28764443" // Üye işyeri 3D şifresi
    const UserCode = "selfTeknikEmre" // Kullanıcı Kodu
    const UserPass = "u3DAC" // Kullanıcı Şifre
    const SecureType = "3DHost" // Güvenlik tipi
    const TxnType = "Auth" // İşlem Tipi
    const InstallmentCount = "0" // Taksit Sayısı
    const Currency = "949" // Para Birimi
    const OrderId = "IN111111111111111111111" // Sipariş Numarası
    const OkUrl = QNB_OK_URL + "?id=" + OrderId // Başarılı işlem URL
    const FailUrl = MERCHANT_FAIL_URL // Başarısız işlem URL
    const PurchAmount = "1.00" // Tutar
    const Lang = "TR" // Dil bilgisi
    const rnd = Date.now().toString()

    // Create hash using native crypto
    const str = MbrId + OrderId + PurchAmount + OkUrl + FailUrl + TxnType + InstallmentCount + rnd + MerchantPass
    const hash = crypto.createHash('sha1')
        .update(str)
        .digest('base64')

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <form method="post" action="https://vpos.qnb.com.tr/Gateway/3DHost.aspx" className="bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-6 text-center">QNB - 3D Host</h1>
                <input type="hidden" name="MbrId" value={MbrId} />
                <input type="hidden" name="MerchantID" value={MerchantID} />
                <input type="hidden" name="UserCode" value={UserCode} />
                <input type="hidden" name="UserPass" value={UserPass} />
                <input type="hidden" name="SecureType" value={SecureType} />
                <input type="hidden" name="TxnType" value={TxnType} />
                <input type="hidden" name="InstallmentCount" value={InstallmentCount} />
                <input type="hidden" name="Currency" value={Currency} />
                <input type="hidden" name="OkUrl" value={OkUrl} />
                <input type="hidden" name="FailUrl" value={FailUrl} />
                <input type="hidden" name="OrderId" value={OrderId} />
                <input type="hidden" name="PurchAmount" value={PurchAmount} />
                <input type="hidden" name="Lang" value={Lang} />
                <input type="hidden" name="Rnd" value={rnd} />
                <input type="hidden" name="Hash" value={hash} />
                <button type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200">
                    Gönder
                </button>
            </form>
        </div>
    )
}