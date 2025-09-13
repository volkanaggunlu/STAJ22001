import { Status } from "@/lib/types/Status"

export const statusColors: Record<Status, string>  = {
    pending: 'bg-yellow-100 text-yellow-800',
    failed: 'bg-red-100 text-red-800',
    paid: 'bg-green-100 text-green-800',
    inShipment: 'bg-blue-100 text-blue-800',
    delivered: 'bg-purple-100 text-purple-800',
    cancelled: 'bg-gray-100 text-gray-800',
}

export const statusTexts: Record<Status, string>  = {
    pending: "Ödeme Bekleniyor",
    failed: "Ödeme Başarısız.",
    paid: "Ödeme Alındı!",
    inShipment: "Kargoda",
    delivered: "Teslim Edildi",
    cancelled: "İptal Edildi",
}