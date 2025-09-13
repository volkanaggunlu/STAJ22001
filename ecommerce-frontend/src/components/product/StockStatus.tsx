'use client'

import { useState, useEffect } from 'react'
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  ClockIcon,
  TruckIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline'

interface StockInfo {
  productId: string
  quantity: number
  stockLevel: 'in-stock' | 'low-stock' | 'out-of-stock' | 'pre-order'
  deliveryDays: number
  minOrderQuantity?: number
  maxOrderQuantity?: number
  supplierStock?: number
  nextStockDate?: string
  isDropShipping?: boolean
  alternativeProducts?: string[]
}

interface StockStatusProps {
  stockInfo: StockInfo
  selectedQuantity: number
  onQuantityChange: (quantity: number) => void
  className?: string
}

export default function StockStatus({
  stockInfo,
  selectedQuantity,
  onQuantityChange,
  className = ''
}: StockStatusProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  const getStockIcon = () => {
    switch (stockInfo.stockLevel) {
      case 'in-stock':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />
      case 'low-stock':
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />
      case 'out-of-stock':
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />
      case 'pre-order':
        return <ClockIcon className="h-5 w-5 text-blue-500" />
      default:
        return <InformationCircleIcon className="h-5 w-5 text-gray-500" />
    }
  }

  const getStockText = () => {
    switch (stockInfo.stockLevel) {
      case 'in-stock':
        return stockInfo.quantity > 20 
          ? 'Stokta Mevcut' 
          : `${stockInfo.quantity} adet stokta`
      case 'low-stock':
        return `Son ${stockInfo.quantity} adet`
      case 'out-of-stock':
        return 'Stokta Yok'
      case 'pre-order':
        return 'Ön Sipariş'
      default:
        return 'Stok Durumu Bilinmiyor'
    }
  }

  const getDeliveryText = () => {
    if (stockInfo.isDropShipping) {
      return `Tedarikçiden ${stockInfo.deliveryDays} iş günü`
    }
    
    if (stockInfo.deliveryDays === 1) {
      return '1 iş günü'
    } else if (stockInfo.deliveryDays <= 3) {
      return `${stockInfo.deliveryDays} iş günü`
    } else {
      return `${stockInfo.deliveryDays} iş günü (Tedarikçi stoğu)`
    }
  }

  const getStockColor = () => {
    switch (stockInfo.stockLevel) {
      case 'in-stock':
        return 'border-green-200 bg-green-50'
      case 'low-stock':
        return 'border-yellow-200 bg-yellow-50'
      case 'out-of-stock':
        return 'border-red-200 bg-red-50'
      case 'pre-order':
        return 'border-blue-200 bg-blue-50'
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  const handleQuantityChange = (change: number) => {
    const newQuantity = Math.max(
      stockInfo.minOrderQuantity || 1,
      Math.min(
        stockInfo.maxOrderQuantity || stockInfo.quantity,
        selectedQuantity + change
      )
    )
    onQuantityChange(newQuantity)
  }

  return (
    <div className={`border rounded-lg ${getStockColor()} ${className}`}>
      {/* Main stock info */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            {getStockIcon()}
            <span className="font-medium text-gray-900">{getStockText()}</span>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            {isExpanded ? 'Daha Az' : 'Detay'}
          </button>
        </div>

        {/* Delivery info */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
          <TruckIcon className="h-4 w-4" />
          <span>Teslimat: {getDeliveryText()}</span>
        </div>

        {/* Quantity selector */}
        {stockInfo.stockLevel !== 'out-of-stock' && (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700">Adet:</span>
              <div className="flex items-center border rounded-md">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={selectedQuantity <= (stockInfo.minOrderQuantity || 1)}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  -
                </button>
                <input
                  type="number"
                  value={selectedQuantity}
                  onChange={(e) => onQuantityChange(parseInt(e.target.value) || 1)}
                  min={stockInfo.minOrderQuantity || 1}
                  max={stockInfo.maxOrderQuantity || stockInfo.quantity}
                  className="w-16 px-2 py-1 text-center border-0 focus:ring-0"
                />
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={selectedQuantity >= (stockInfo.maxOrderQuantity || stockInfo.quantity)}
                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  +
                </button>
              </div>
            </div>
            
            {stockInfo.minOrderQuantity && stockInfo.minOrderQuantity > 1 && (
              <span className="text-xs text-gray-500">
                Min: {stockInfo.minOrderQuantity} adet
              </span>
            )}
          </div>
        )}
      </div>

      {/* Extended info */}
      {isExpanded && (
        <div className="border-t px-4 py-3 bg-white">
          <div className="space-y-2 text-sm">
            {stockInfo.supplierStock && (
              <div className="flex justify-between">
                <span className="text-gray-600">Tedarikçi Stoku:</span>
                <span className="font-medium">{stockInfo.supplierStock} adet</span>
              </div>
            )}
            
            {stockInfo.nextStockDate && (
              <div className="flex justify-between">
                <span className="text-gray-600">Sonraki Stok Girişi:</span>
                <span className="font-medium">{stockInfo.nextStockDate}</span>
              </div>
            )}
            
            {stockInfo.isDropShipping && (
              <div className="flex items-start space-x-2 p-2 bg-blue-50 rounded">
                <InformationCircleIcon className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <span className="text-blue-700 text-xs">
                  Bu ürün doğrudan tedarikçiden gönderilir. Teslimat süresi biraz daha uzun olabilir.
                </span>
              </div>
            )}
            
            {stockInfo.stockLevel === 'out-of-stock' && stockInfo.alternativeProducts && (
              <div className="mt-3 p-3 bg-gray-50 rounded">
                <h5 className="font-medium text-gray-900 mb-2">Alternatif Ürünler:</h5>
                <div className="space-y-1">
                  {stockInfo.alternativeProducts.map((product, index) => (
                    <button
                      key={index}
                      className="text-blue-600 hover:text-blue-800 text-sm block"
                    >
                      {product}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// Example usage component
export function ExampleStockStatus() {
  const [quantity, setQuantity] = useState(1)
  
  const exampleStock: StockInfo = {
    productId: 'arduino-uno-r3',
    quantity: 15,
    stockLevel: 'low-stock',
    deliveryDays: 2,
    minOrderQuantity: 1,
    maxOrderQuantity: 50,
    supplierStock: 150,
    nextStockDate: '2024-01-15',
    isDropShipping: false,
    alternativeProducts: [
      'Arduino Uno R4 WiFi',
      'Arduino Nano Every',
      'Arduino Leonardo'
    ]
  }

  return (
    <StockStatus
      stockInfo={exampleStock}
      selectedQuantity={quantity}
      onQuantityChange={setQuantity}
    />
  )
} 