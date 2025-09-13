'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { X, MessageCircle } from "lucide-react"
import WhatsappIcon from '@/assets/icons/Whatsapp'
import { event } from '@/lib/fpixel'

export default function WhatsAppButtonOverlay({ phoneNumber = "1234567890" }) {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  const handleWhatsAppClick = () => {
    event('Contact')
    window.open(`https://wa.me/${phoneNumber}`, '_blank')
  }


  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="relative">
        <Button 
          onClick={handleWhatsAppClick}
          className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg"
        >
          <WhatsappIcon className="h-6 w-6" />
          <span className="sr-only">Open WhatsApp chat</span>
        </Button>
        <Button
          onClick={() => setIsVisible(false)}
          variant="secondary"
          size="icon"
          className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close WhatsApp button</span>
        </Button>
      </div>
    </div>
  )
}