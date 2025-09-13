'use client'

import { useState, useEffect } from 'react'
import { 
  HeartIcon, 
  TrashIcon,
  ShareIcon,
  ShoppingCartIcon,
  FunnelIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'

interface WishlistProduct {
  id: string
  name: string
  brand: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviewCount: number
  inStock: boolean
  dateAdded: string
  lastPriceCheck: string
  priceHistory: {
    date: string
    price: number
  }[]
}

interface WishlistManagerProps {
  userId: string
  className?: string
}

// Custom hook for wishlist management
function useWishlist(userId: string) {
  const [wishlistItems, setWishlistItems] = useState<WishlistProduct[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API call to load wishlist
    const loadWishlist = async () => {
      setIsLoading(true)
      // Mock data - in real app, this would be an API call
      const mockWishlist: WishlistProduct[] = [
        {
          id: '1',
          name: 'Arduino Uno R3',
          brand: 'Arduino',
          price: 299.99,
          originalPrice: 349.99,
          image: '/products/arduino-uno.jpg',
          category: 'Mikroişlemci',
          rating: 4.8,
          reviewCount: 156,
          inStock: true,
          dateAdded: '2024-01-10',
          lastPriceCheck: '2024-01-15',
          priceHistory: [
            { date: '2024-01-10', price: 349.99 },
            { date: '2024-01-12', price: 329.99 },
            { date: '2024-01-15', price: 299.99 }
          ]
        },
        {
          id: '2',
          name: 'ESP32 Development Board',
          brand: 'Espressif',
          price: 149.99,
          image: '/products/esp32.jpg',
          category: 'Mikroişlemci',
          rating: 4.6,
          reviewCount: 89,
          inStock: false,
          dateAdded: '2024-01-08',
          lastPriceCheck: '2024-01-15',
          priceHistory: [
            { date: '2024-01-08', price: 149.99 }
          ]
        }
      ]
      
      setTimeout(() => {
        setWishlistItems(mockWishlist)
        setIsLoading(false)
      }, 500)
    }

    loadWishlist()
  }, [userId])

  const addToWishlist = (product: Omit<WishlistProduct, 'dateAdded' | 'lastPriceCheck' | 'priceHistory'>) => {
    const newItem: WishlistProduct = {
      ...product,
      dateAdded: new Date().toISOString().split('T')[0],
      lastPriceCheck: new Date().toISOString().split('T')[0],
      priceHistory: [{ date: new Date().toISOString().split('T')[0], price: product.price }]
    }
    setWishlistItems(prev => [...prev, newItem])
  }

  const removeFromWishlist = (productId: string) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId))
  }

  const isInWishlist = (productId: string) => {
    return wishlistItems.some(item => item.id === productId)
  }

  return {
    wishlistItems,
    isLoading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  }
}

export default function WishlistManager({ userId, className = '' }: WishlistManagerProps) {
  const { wishlistItems, isLoading, removeFromWishlist } = useWishlist(userId)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'dateAdded' | 'price' | 'name'>('dateAdded')
  const [showPriceDropsOnly, setShowPriceDropsOnly] = useState(false)

  // Get unique categories
  const categories = Array.from(new Set(wishlistItems.map(item => item.category)))

  // Filter and sort items
  const filteredItems = wishlistItems
    .filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.brand.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
      const matchesPriceDrop = !showPriceDropsOnly || 
        (item.originalPrice && item.price < item.originalPrice)
      
      return matchesSearch && matchesCategory && matchesPriceDrop
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price
        case 'name':
          return a.name.localeCompare(b.name)
        case 'dateAdded':
        default:
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
      }
    })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(price)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('tr-TR')
  }

  const getPriceChange = (item: WishlistProduct) => {
    if (!item.originalPrice) return null
    const change = item.price - item.originalPrice
    const percentage = ((change / item.originalPrice) * 100).toFixed(1)
    return { change, percentage }
  }

  const handleShareWishlist = () => {
    const wishlistUrl = `${window.location.origin}/wishlist/${userId}`
    navigator.clipboard.writeText(wishlistUrl)
    // Show success message
  }

  const handleAddToCart = (productId: string) => {
    // Add to cart logic
    console.log('Adding to cart:', productId)
  }

  if (isLoading) {
    return (
      <div className={`bg-white rounded-lg shadow-sm border ${className}`}>
        <div className="p-6">
          <div className="animate-pulse space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex space-x-4">
                <div className="w-20 h-20 bg-gray-200 rounded"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm border ${className}`}>
      {/* Header */}
      <div className="border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <HeartSolidIcon className="h-6 w-6 text-red-500" />
            <h3 className="text-lg font-semibold text-gray-900">
              Favori Listem ({wishlistItems.length})
            </h3>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleShareWishlist}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              <ShareIcon className="h-4 w-4 mr-2" />
              Paylaş
            </button>
            <button className="inline-flex items-center px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100">
              Tümünü Sepete Ekle
            </button>
          </div>
        </div>
      </div>

      {/* Filters and search */}
      <div className="border-b px-6 py-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Favorilerinde ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Category filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">Tüm Kategoriler</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'dateAdded' | 'price' | 'name')}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="dateAdded">Eklenme Tarihi</option>
            <option value="price">Fiyat</option>
            <option value="name">İsim</option>
          </select>
        </div>

        {/* Price drops filter */}
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={showPriceDropsOnly}
            onChange={(e) => setShowPriceDropsOnly(e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700">Sadece fiyatı düşenleri göster</span>
        </label>
      </div>

      {/* Wishlist items */}
      <div className="p-6">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <HeartIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {wishlistItems.length === 0 
                ? 'Favori listesi boş' 
                : 'Filtreleme kriterlerine uygun ürün bulunamadı'
              }
            </h3>
            <p className="text-gray-500">
              {wishlistItems.length === 0 
                ? 'Beğendiğin ürünleri favorilere ekleyerek burada görebilirsin'
                : 'Farklı filtreler deneyebilirsin'
              }
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map((item) => {
              const priceChange = getPriceChange(item)
              
              return (
                <div key={item.id} className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50">
                  {/* Product image */}
                  <div className="flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="rounded-md"
                    />
                  </div>

                  {/* Product info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                          {item.name}
                        </h4>
                        <p className="text-sm text-gray-500">{item.brand}</p>
                        <p className="text-xs text-gray-400">
                          Kategori: {item.category}
                        </p>
                      </div>
                      
                      {/* Price and stock status */}
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-blue-600">
                            {formatPrice(item.price)}
                          </span>
                          {item.originalPrice && (
                            <span className="text-sm text-gray-400 line-through">
                              {formatPrice(item.originalPrice)}
                            </span>
                          )}
                        </div>
                        {priceChange && (
                          <span className="text-xs text-green-600">
                            %{priceChange.percentage} indirim
                          </span>
                        )}
                        <div className="mt-1">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            item.inStock 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {item.inStock ? 'Stokta' : 'Stokta Yok'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Additional info */}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>Eklenme: {formatDate(item.dateAdded)}</span>
                        <span>★ {item.rating} ({item.reviewCount})</span>
                      </div>
                      
                      {/* Action buttons */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleAddToCart(item.id)}
                          disabled={!item.inStock}
                          className="inline-flex items-center px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <ShoppingCartIcon className="h-3 w-3 mr-1" />
                          Sepete Ekle
                        </button>
                        <button
                          onClick={() => removeFromWishlist(item.id)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

// Wishlist toggle button component
export function WishlistToggle({ 
  productId, 
  userId,
  className = '' 
}: { 
  productId: string
  userId: string
  className?: string 
}) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist(userId)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleToggle = () => {
    setIsAnimating(true)
    if (isInWishlist(productId)) {
      removeFromWishlist(productId)
    } else {
      // In real app, you'd get product details from props or API
      const mockProduct = {
        id: productId,
        name: 'Sample Product',
        brand: 'Sample Brand',
        price: 100,
        image: '/placeholder.jpg',
        category: 'Sample Category',
        rating: 4.5,
        reviewCount: 10,
        inStock: true
      }
      addToWishlist(mockProduct)
    }
    setTimeout(() => setIsAnimating(false), 200)
  }

  return (
    <button
      onClick={handleToggle}
      className={`p-2 rounded-full transition-colors ${
        isInWishlist(productId)
          ? 'text-red-500 hover:bg-red-50'
          : 'text-gray-400 hover:bg-gray-50'
      } ${isAnimating ? 'scale-110' : ''} transition-transform ${className}`}
    >
      {isInWishlist(productId) ? (
        <HeartSolidIcon className="h-5 w-5" />
      ) : (
        <HeartIcon className="h-5 w-5" />
      )}
    </button>
  )
} 