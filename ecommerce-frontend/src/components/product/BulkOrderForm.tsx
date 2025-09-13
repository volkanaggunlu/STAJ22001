'use client'

import { useState } from 'react'
import { 
  DocumentTextIcon,
  PlusIcon,
  TrashIcon,
  DocumentArrowDownIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClipboardDocumentListIcon
} from '@heroicons/react/24/outline'

interface BulkOrderItem {
  id: string
  productCode: string
  productName: string
  unitPrice: number
  quantity: number
  discount: number
  totalPrice: number
  notes?: string
  availability: 'in-stock' | 'limited' | 'out-of-stock' | 'special-order'
  leadTime?: number
}

interface BulkOrderFormProps {
  onSubmit: (order: BulkOrderData) => void
  className?: string
}

interface BulkOrderData {
  customerInfo: {
    companyName: string
    contactPerson: string
    email: string
    phone: string
    taxNumber?: string
    address: string
  }
  items: BulkOrderItem[]
  deliveryPreference: 'standard' | 'express' | 'scheduled'
  paymentTerms: 'immediate' | 'net30' | 'net60'
  specialRequests?: string
  projectReference?: string
}

export default function BulkOrderForm({ onSubmit, className = '' }: BulkOrderFormProps) {
  const [formData, setFormData] = useState<BulkOrderData>({
    customerInfo: {
      companyName: '',
      contactPerson: '',
      email: '',
      phone: '',
      taxNumber: '',
      address: ''
    },
    items: [
      {
        id: '1',
        productCode: '',
        productName: '',
        unitPrice: 0,
        quantity: 1,
        discount: 0,
        totalPrice: 0,
        availability: 'in-stock'
      }
    ],
    deliveryPreference: 'standard',
    paymentTerms: 'immediate'
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const addItem = () => {
    const newItem: BulkOrderItem = {
      id: Date.now().toString(),
      productCode: '',
      productName: '',
      unitPrice: 0,
      quantity: 1,
      discount: 0,
      totalPrice: 0,
      availability: 'in-stock'
    }
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }))
  }

  const removeItem = (itemId: string) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }))
  }

  const updateItem = (itemId: string, field: keyof BulkOrderItem, value: any) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(item => {
        if (item.id === itemId) {
          const updatedItem = { ...item, [field]: value }
          
          // Recalculate total price when quantity, unit price, or discount changes
          if (field === 'quantity' || field === 'unitPrice' || field === 'discount') {
            const subtotal = updatedItem.quantity * updatedItem.unitPrice
            const discountAmount = subtotal * (updatedItem.discount / 100)
            updatedItem.totalPrice = subtotal - discountAmount
          }
          
          return updatedItem
        }
        return item
      })
    }))
  }

  const updateCustomerInfo = (field: keyof BulkOrderData['customerInfo'], value: string) => {
    setFormData(prev => ({
      ...prev,
      customerInfo: { ...prev.customerInfo, [field]: value }
    }))
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    // Customer info validation
    if (!formData.customerInfo.companyName) newErrors.companyName = 'Firma adı gerekli'
    if (!formData.customerInfo.contactPerson) newErrors.contactPerson = 'İletişim kişisi gerekli'
    if (!formData.customerInfo.email) newErrors.email = 'E-posta gerekli'
    if (!formData.customerInfo.phone) newErrors.phone = 'Telefon gerekli'

    // Items validation
    formData.items.forEach((item, index) => {
      if (!item.productCode) newErrors[`item_${index}_code`] = 'Ürün kodu gerekli'
      if (item.quantity <= 0) newErrors[`item_${index}_quantity`] = 'Geçerli miktar giriniz'
    })

    if (formData.items.length === 0) {
      newErrors.items = 'En az bir ürün eklemelisiniz'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    
    try {
      await onSubmit(formData)
      // Reset form or show success message
    } catch (error) {
      console.error('Bulk order submission failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      // Process CSV/Excel file to populate items
      // This would typically parse the file and populate the items array
    }
  }

  const downloadTemplate = () => {
    // Generate and download CSV template
    const csvContent = 'Ürün Kodu,Ürün Adı,Miktar,Birim Fiyat,İndirim (%),Notlar\n'
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'toplu_siparis_sablonu.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const getTotalAmount = () => {
    return formData.items.reduce((sum, item) => sum + item.totalPrice, 0)
  }

  const getTotalItems = () => {
    return formData.items.reduce((sum, item) => sum + item.quantity, 0)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(price)
  }

  const getAvailabilityIcon = (availability: BulkOrderItem['availability']) => {
    switch (availability) {
      case 'in-stock':
        return <CheckCircleIcon className="h-4 w-4 text-green-500" />
      case 'limited':
        return <ExclamationTriangleIcon className="h-4 w-4 text-yellow-500" />
      case 'out-of-stock':
        return <ExclamationTriangleIcon className="h-4 w-4 text-red-500" />
      case 'special-order':
        return <ClipboardDocumentListIcon className="h-4 w-4 text-blue-500" />
      default:
        return null
    }
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm border ${className}`}>
      {/* Header */}
      <div className="border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <DocumentTextIcon className="h-6 w-6 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Toplu Sipariş Formu</h3>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={downloadTemplate}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              <DocumentArrowDownIcon className="h-4 w-4 mr-2" />
              Şablon İndir
            </button>
            <label className="inline-flex items-center px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100 cursor-pointer">
              <DocumentArrowDownIcon className="h-4 w-4 mr-2" />
              Dosyadan Yükle
              <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-8">
        {/* Customer Information */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-4">Firma Bilgileri</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Firma Adı *
              </label>
              <input
                type="text"
                value={formData.customerInfo.companyName}
                onChange={(e) => updateCustomerInfo('companyName', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${
                  errors.companyName ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Firma adınızı giriniz"
              />
              {errors.companyName && (
                <p className="text-red-600 text-xs mt-1">{errors.companyName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                İletişim Kişisi *
              </label>
              <input
                type="text"
                value={formData.customerInfo.contactPerson}
                onChange={(e) => updateCustomerInfo('contactPerson', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${
                  errors.contactPerson ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Ad Soyad"
              />
              {errors.contactPerson && (
                <p className="text-red-600 text-xs mt-1">{errors.contactPerson}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                E-posta *
              </label>
              <input
                type="email"
                value={formData.customerInfo.email}
                onChange={(e) => updateCustomerInfo('email', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${
                  errors.email ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="ornek@firma.com"
              />
              {errors.email && (
                <p className="text-red-600 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Telefon *
              </label>
              <input
                type="tel"
                value={formData.customerInfo.phone}
                onChange={(e) => updateCustomerInfo('phone', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${
                  errors.phone ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="+90 5XX XXX XX XX"
              />
              {errors.phone && (
                <p className="text-red-600 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Vergi Numarası
              </label>
              <input
                type="text"
                value={formData.customerInfo.taxNumber}
                onChange={(e) => updateCustomerInfo('taxNumber', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                placeholder="XXXXXXXXXX"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Proje Referansı
              </label>
              <input
                type="text"
                value={formData.projectReference || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, projectReference: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                placeholder="Proje adı veya referans numarası"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Adres
            </label>
            <textarea
              value={formData.customerInfo.address}
              onChange={(e) => updateCustomerInfo('address', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Teslimat adresi"
            />
          </div>
        </div>

        {/* Product Items */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-medium text-gray-900">Ürün Listesi</h4>
            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100"
            >
              <PlusIcon className="h-4 w-4 mr-2" />
              Ürün Ekle
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Ürün Kodu
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Ürün Adı
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Miktar
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Birim Fiyat
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    İndirim (%)
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Toplam
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Durum
                  </th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {formData.items.map((item, index) => (
                  <tr key={item.id}>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={item.productCode}
                        onChange={(e) => updateItem(item.id, 'productCode', e.target.value)}
                        className={`w-full px-2 py-1 text-sm border rounded ${
                          errors[`item_${index}_code`] ? 'border-red-300' : 'border-gray-300'
                        }`}
                        placeholder="ARD-UNO-R3"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={item.productName}
                        onChange={(e) => updateItem(item.id, 'productName', e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                        placeholder="Arduino Uno R3"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
                        className={`w-20 px-2 py-1 text-sm border rounded ${
                          errors[`item_${index}_quantity`] ? 'border-red-300' : 'border-gray-300'
                        }`}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={item.unitPrice}
                        onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                        className="w-24 px-2 py-1 text-sm border border-gray-300 rounded"
                        placeholder="0.00"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={item.discount}
                        onChange={(e) => updateItem(item.id, 'discount', parseFloat(e.target.value) || 0)}
                        className="w-16 px-2 py-1 text-sm border border-gray-300 rounded"
                        placeholder="0"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm font-medium">
                      {formatPrice(item.totalPrice)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-1">
                        {getAvailabilityIcon(item.availability)}
                        <select
                          value={item.availability}
                          onChange={(e) => updateItem(item.id, 'availability', e.target.value)}
                          className="text-xs border border-gray-300 rounded"
                        >
                          <option value="in-stock">Stokta</option>
                          <option value="limited">Sınırlı</option>
                          <option value="out-of-stock">Stokta Yok</option>
                          <option value="special-order">Özel Sipariş</option>
                        </select>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                        disabled={formData.items.length === 1}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {errors.items && (
            <p className="text-red-600 text-sm mt-2">{errors.items}</p>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-900 mb-3">Sipariş Özeti</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Toplam Ürün:</span>
              <span className="font-medium ml-2">{formData.items.length}</span>
            </div>
            <div>
              <span className="text-gray-600">Toplam Adet:</span>
              <span className="font-medium ml-2">{getTotalItems()}</span>
            </div>
            <div>
              <span className="text-gray-600">Toplam Tutar:</span>
              <span className="font-bold text-blue-600 ml-2">{formatPrice(getTotalAmount())}</span>
            </div>
            <div>
              <span className="text-gray-600">KDV Hariç:</span>
              <span className="font-medium ml-2">{formatPrice(getTotalAmount() / 1.2)}</span>
            </div>
          </div>
        </div>

        {/* Delivery and Payment Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Teslimat Tercihi
            </label>
            <select
              value={formData.deliveryPreference}
              onChange={(e) => setFormData(prev => ({ ...prev, deliveryPreference: e.target.value as any }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="standard">Standart Teslimat (5-7 iş günü)</option>
              <option value="express">Hızlı Teslimat (2-3 iş günü)</option>
              <option value="scheduled">Planlı Teslimat</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ödeme Koşulları
            </label>
            <select
              value={formData.paymentTerms}
              onChange={(e) => setFormData(prev => ({ ...prev, paymentTerms: e.target.value as any }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="immediate">Peşin Ödeme</option>
              <option value="net30">30 Gün Vadeli</option>
              <option value="net60">60 Gün Vadeli</option>
            </select>
          </div>
        </div>

        {/* Special Requests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Özel İstekler
          </label>
          <textarea
            value={formData.specialRequests || ''}
            onChange={(e) => setFormData(prev => ({ ...prev, specialRequests: e.target.value }))}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            placeholder="Özel taleplerinizi, paketleme gereksinimlerinizi veya notlarınızı buraya yazabilirsiniz..."
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Gönderiliyor...' : 'Toplu Sipariş Ver'}
          </button>
        </div>
      </form>
    </div>
  )
} 