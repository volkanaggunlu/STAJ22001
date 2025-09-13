'use client'

import { useSearchParams } from 'next/navigation'

export default function PayTRPaymentForm() {
    const searchParams = useSearchParams();
    const token = searchParams.get('token')

    return (
        <div className="w-full h-screen">
            <iframe
            src={`https://www.paytr.com/odeme/guvenli/${token}`}
            id="paytriframe"
            allowFullScreen
            className="w-full h-full"
            />
        </div>
    )
}