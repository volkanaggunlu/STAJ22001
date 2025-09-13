import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Truck, CheckCircle2 } from 'lucide-react'
import { Order } from '@/lib/types/Order'
import { Status } from '@/lib/types/Status'
import PrimaryLinkButton from '@/components/atoms/PrimaryLinkButton'
import { getOrder } from "@/ecommerce/orders"
import { DeliveryConfetti } from "./DeliveredConfetti"

const shipmentStages: Status[] = ['paid', 'inShipment', 'delivered']

export default async function Page({
    params,
    searchParams,
}: {
    params: { slug: string }
    searchParams: { id: string }
}) {
    const fetchedOrder = await getOrder(searchParams.id)
    const currentStatus = fetchedOrder.status;

    const getStatusIcon = (status: Status) => {
        switch (status) {
            case 'paid':
                return <Package className="h-6 w-6" />
            case 'inShipment':
                return <Truck className="h-6 w-6" />
            case 'delivered':
                return <CheckCircle2 className="h-6 w-6" />
        }
    }

    const getStatusText = (status: Status) => {
        switch (status) {
            case 'paid':
                return "Hazırlanıyor"
            case 'inShipment':
                return "Kargoda"
            case 'delivered':
                return "Teslim edildi"
        }
    }

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="text-2xl font-bold flex items-center gap-2">
                    <Package className="h-6 w-6" />
                    Sipariş Durumu
                </CardTitle>
            </CardHeader>
            <CardContent>
                {!currentStatus ? (
                    <p>Bu ID ile bir sipariş bulunamadı. Lütfen bizimle iletişime geçin.</p>
                ) : currentStatus === "pending" ?
                    (
                        <p>Ödemeniz işleniyor. Lütfen 5 dakika içinde tekrar göz atınız.</p>
                    )
                    : (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                {shipmentStages.map((stage, index) => {
                                    const isCurrent = stage === currentStatus
                                    const isPast = shipmentStages.indexOf(stage) < shipmentStages.indexOf(currentStatus)
                                    return (
                                        <div key={stage} className="flex flex-col items-center">
                                            <DeliveryConfetti status={currentStatus} />
                                            <div
                                                className={`w-12 h-12 rounded-full flex items-center justify-center ${isCurrent ? 'bg-blue-500 text-white' :
                                                    isPast ? 'bg-green-500 text-white' :
                                                        'bg-gray-200 text-gray-400'
                                                    }`}
                                            >
                                                {getStatusIcon(stage)}
                                            </div>
                                            <p className={`mt-2 text-sm font-medium ${isCurrent ? 'text-blue-500' :
                                                isPast ? 'text-green-500' :
                                                    'text-gray-400'
                                                }`}>
                                                {getStatusText(stage)}
                                            </p>
                                            {index < shipmentStages.length - 1 && (
                                                <div
                                                    className={`h-1 w-16 mt-2 ${isPast ? 'bg-green-500' : 'bg-gray-200'
                                                        }`}
                                                />
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                            <p className="text-center text-lg font-semibold mt-4">
                                Güncel Durum: {getStatusText(currentStatus)}
                            </p>
                            {currentStatus === 'inShipment' || currentStatus === "delivered" ?
                                (
                                    <PrimaryLinkButton
                                        href={`https://basitkargo.com/takip/${fetchedOrder.basit_kargo_id}`}
                                        newTab={true}
                                        variant={'default'}
                                    >
                                        Kargo yolculuğunun detaylarını gör.
                                    </PrimaryLinkButton>
                                ) : (
                                    <p className="text-center">
                                        12.00'dan önce verilen siparişlerinizi aynı gün kargoya veriyoruz 🤗🤗 (haftasonu hariç 😶)
                                    </p>
                                )}
                        </div>
                    )
                }
            </CardContent >
        </Card >
    )
}

