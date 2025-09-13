'use client'

import { useState } from 'react'
import { 
  XMarkIcon, 
  PlusIcon, 
  ScaleIcon,
  CheckIcon,
  XIcon,
  StarIcon
} from '@heroicons/react/24/outline'
import Image from 'next/image'

interface ComparisonProduct {
  id: string
  name: string
  brand: string
  price: number
  image: string
  rating: number
  reviewCount: number
  specifications: Record<string, string | number>
  features: string[]
  inStock: boolean
  category: string
}

interface ProductComparisonProps {
  products: ComparisonProduct[]
  onRemoveProduct: (productId: string) => void
  onAddProduct: () => void
  maxProducts?: number
  className?: string
}

export default function ProductComparison({
  products,
  onRemoveProduct,
  onAddProduct,
  maxProducts = 4,
  className = ''
}: ProductComparisonProps) {
  const [selectedSpecs, setSelectedSpecs] = useState<string[]>([])
  const [showOnlyDifferences, setShowOnlyDifferences] = useState(false)

  // Get all unique specification keys
  const allSpecs = Array.from(
    new Set(
      products.flatMap(product => Object.keys(product.specifications))
    )
  ).sort()

  // Get all unique features
  const allFeatures = Array.from(
    new Set(
      products.flatMap(product => product.features)
    )
  ).sort()

  // Filter specs to show only differences if toggle is on
  const displaySpecs = showOnlyDifferences 
    ? allSpecs.filter(spec => {
        const values = products.map(p => p.specifications[spec])
        return new Set(values).size > 1
      })
    : allSpecs

  // Filter features to show only differences if toggle is on
  const displayFeatures = showOnlyDifferences
    ? allFeatures.filter(feature => {
        const hasFeature = products.map(p => p.features.includes(feature))
        return new Set(hasFeature).size > 1
      })
    : allFeatures

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(price)
  }

  const getSpecValue = (product: ComparisonProduct, spec: string) => {
    const value = product.specifications[spec]
    return value !== undefined ? value.toString() : '-'
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm border ${className}`}>
      {/* Header */}
      <div className="border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ScaleIcon className="h-6 w-6 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              Ürün Karşılaştırması ({products.length})
            </h3>
          </div>
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={showOnlyDifferences}
                onChange={(e) => setShowOnlyDifferences(e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Sadece Farklılıkları Göster</span>
            </label>
            {products.length < maxProducts && (
              <button
                onClick={onAddProduct}
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100"
              >
                <PlusIcon className="h-4 w-4 mr-2" />
                Ürün Ekle
              </button>
            )}
          </div>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12">
          <ScaleIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Karşılaştırma listesi boş
          </h3>
          <p className="text-gray-500 mb-4">
            Ürünleri karşılaştırmak için ekleyin
          </p>
          <button
            onClick={onAddProduct}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            İlk Ürünü Ekle
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-900 sticky left-0 bg-gray-50">
                  Özellik
                </th>
                {products.map((product) => (
                  <th key={product.id} className="px-4 py-4 text-center min-w-64">
                    <div className="relative">
                      <button
                        onClick={() => onRemoveProduct(product.id)}
                        className="absolute -top-2 -right-2 p-1 bg-red-100 rounded-full hover:bg-red-200"
                      >
                        <XMarkIcon className="h-4 w-4 text-red-600" />
                      </button>
                      <div className="space-y-3">
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={80}
                          height={80}
                          className="mx-auto rounded-md"
                        />
                        <div>
                          <h4 className="font-medium text-gray-900 text-sm">
                            {product.name}
                          </h4>
                          <p className="text-xs text-gray-500">{product.brand}</p>
                        </div>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {/* Price row */}
              <tr>
                <td className="px-6 py-4 text-sm font-medium text-gray-900 bg-gray-50 sticky left-0">
                  Fiyat
                </td>
                {products.map((product) => (
                  <td key={product.id} className="px-4 py-4 text-center">
                    <span className="text-lg font-bold text-blue-600">
                      {formatPrice(product.price)}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Rating row */}
              <tr className="bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900 sticky left-0 bg-gray-50">
                  Değerlendirme
                </td>
                {products.map((product) => (
                  <td key={product.id} className="px-4 py-4 text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-xs text-gray-500">
                        ({product.reviewCount})
                      </span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Stock status row */}
              <tr>
                <td className="px-6 py-4 text-sm font-medium text-gray-900 bg-gray-50 sticky left-0">
                  Stok Durumu
                </td>
                {products.map((product) => (
                  <td key={product.id} className="px-4 py-4 text-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      product.inStock 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.inStock ? 'Stokta' : 'Stokta Yok'}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Specifications */}
              {displaySpecs.map((spec, index) => (
                <tr key={spec} className={index % 2 === 0 ? 'bg-gray-50' : ''}>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 bg-gray-50 sticky left-0">
                    {spec}
                  </td>
                  {products.map((product) => (
                    <td key={product.id} className="px-4 py-4 text-center text-sm">
                      {getSpecValue(product, spec)}
                    </td>
                  ))}
                </tr>
              ))}

              {/* Features section header */}
              <tr className="bg-blue-50">
                <td className="px-6 py-4 text-sm font-bold text-blue-900 sticky left-0 bg-blue-50">
                  Özellikler
                </td>
                {products.map((product) => (
                  <td key={product.id} className="px-4 py-4"></td>
                ))}
              </tr>

              {/* Features */}
              {displayFeatures.map((feature, index) => (
                <tr key={feature} className={index % 2 === 0 ? 'bg-gray-50' : ''}>
                  <td className="px-6 py-4 text-sm text-gray-700 bg-gray-50 sticky left-0">
                    {feature}
                  </td>
                  {products.map((product) => (
                    <td key={product.id} className="px-4 py-4 text-center">
                      {product.features.includes(feature) ? (
                        <CheckIcon className="h-5 w-5 text-green-500 mx-auto" />
                      ) : (
                        <XIcon className="h-5 w-5 text-red-400 mx-auto" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Action buttons */}
      {products.length > 0 && (
        <div className="border-t px-6 py-4 bg-gray-50">
          <div className="flex justify-between">
            <button
              onClick={() => {
                products.forEach(product => onRemoveProduct(product.id))
              }}
              className="text-sm text-red-600 hover:text-red-800"
            >
              Tümünü Temizle
            </button>
            <div className="space-x-2">
              <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                PDF Olarak İndir
              </button>
              <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                Karşılaştırmayı Paylaş
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Example usage component
export function ExampleProductComparison() {
  const [products, setProducts] = useState<ComparisonProduct[]>([
    {
      id: '1',
      name: 'Arduino Uno R3',
      brand: 'Arduino',
      price: 299.99,
      image: '/products/arduino-uno.jpg',
      rating: 4.8,
      reviewCount: 156,
      inStock: true,
      category: 'Mikroişlemci',
      specifications: {
        'İşlemci': 'ATmega328P',
        'Çalışma Voltajı': '5V',
        'Dijital I/O': '14',
        'Analog Girişler': '6',
        'Flash Bellek': '32KB',
        'SRAM': '2KB',
        'Clock Hızı': '16MHz'
      },
      features: [
        'USB Bağlantısı',
        'Reset Butonu',
        'LED İndikatörü',
        'Breadboard Uyumlu',
        'Open Source'
      ]
    },
    {
      id: '2',
      name: 'Raspberry Pi 4 Model B',
      brand: 'Raspberry Pi Foundation',
      price: 899.99,
      image: '/products/raspberry-pi-4.jpg',
      rating: 4.9,
      reviewCount: 203,
      inStock: false,
      category: 'Mikroişlemci',
      specifications: {
        'İşlemci': 'Quad-core ARM Cortex-A72',
        'RAM': '4GB',
        'GPIO Pinleri': '40',
        'USB Portları': '4',
        'HDMI': '2x Micro HDMI',
        'Ethernet': 'Gigabit',
        'Wi-Fi': '802.11ac'
      },
      features: [
        'Wi-Fi Desteği',
        'Bluetooth',
        '4K Video Çıkışı',
        'Ethernet Portu',
        'Camera Connector',
        'PoE Desteği'
      ]
    }
  ])

  const handleRemoveProduct = (productId: string) => {
    setProducts(products.filter(p => p.id !== productId))
  }

  const handleAddProduct = () => {
    // This would typically open a product selection modal
    console.log('Add product clicked')
  }

  return (
    <ProductComparison
      products={products}
      onRemoveProduct={handleRemoveProduct}
      onAddProduct={handleAddProduct}
      maxProducts={4}
    />
  )
} 