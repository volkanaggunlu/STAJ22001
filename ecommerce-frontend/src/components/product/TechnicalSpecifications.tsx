'use client'

import { ClipboardDocumentIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

interface Specification {
  label: string
  value: string
  unit?: string
  icon?: string
}

interface SpecificationGroup {
  title: string
  specifications: Specification[]
}

interface TechnicalSpecificationsProps {
  productName: string
  specifications: SpecificationGroup[]
  datasheetUrl?: string
  manualUrl?: string
  className?: string
}

export default function TechnicalSpecifications({
  productName,
  specifications,
  datasheetUrl,
  manualUrl,
  className = ''
}: TechnicalSpecificationsProps) {
  const [activeTab, setActiveTab] = useState(0)

  const handleCopySpecs = () => {
    const specsText = specifications
      .map(group => 
        `${group.title}:\n${group.specifications
          .map(spec => `- ${spec.label}: ${spec.value}${spec.unit || ''}`)
          .join('\n')}`
      )
      .join('\n\n')
    
    navigator.clipboard.writeText(`${productName} - Teknik Özellikler\n\n${specsText}`)
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm border ${className}`}>
      {/* Header */}
      <div className="border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Teknik Özellikler</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopySpecs}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              <ClipboardDocumentIcon className="h-4 w-4 mr-2" />
              Kopyala
            </button>
            {datasheetUrl && (
              <a
                href={datasheetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors"
              >
                <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                Datasheet
              </a>
            )}
            {manualUrl && (
              <a
                href={manualUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-green-700 bg-green-50 rounded-md hover:bg-green-100 transition-colors"
              >
                <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                Manual
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Tabs for multiple specification groups */}
      {specifications.length > 1 && (
        <div className="border-b">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {specifications.map((group, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === index
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {group.title}
              </button>
            ))}
          </nav>
        </div>
      )}

      {/* Specifications content */}
      <div className="p-6">
        {specifications.map((group, groupIndex) => (
          <div
            key={groupIndex}
            className={`${
              specifications.length > 1 ? (activeTab === groupIndex ? 'block' : 'hidden') : 'block'
            }`}
          >
            {specifications.length === 1 && (
              <h4 className="text-md font-medium text-gray-900 mb-4">{group.title}</h4>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {group.specifications.map((spec, specIndex) => (
                <div
                  key={specIndex}
                  className="flex justify-between items-center py-3 px-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-2">
                    {spec.icon && (
                      <span className="text-lg" role="img" aria-label={spec.label}>
                        {spec.icon}
                      </span>
                    )}
                    <span className="text-sm font-medium text-gray-700">{spec.label}</span>
                  </div>
                  <span className="text-sm text-gray-900 font-mono">
                    {spec.value}
                    {spec.unit && <span className="text-gray-500 ml-1">{spec.unit}</span>}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Additional info */}
      <div className="border-t bg-gray-50 px-6 py-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>📋 Teknik özellikler üretici tarafından sağlanmıştır</span>
          <span>🔄 Son güncelleme: {new Date().toLocaleDateString('tr-TR')}</span>
        </div>
      </div>
    </div>
  )
}

// Example usage component
export function ExampleTechnicalSpecs() {
  const exampleSpecs: SpecificationGroup[] = [
    {
      title: 'Genel Özellikler',
      specifications: [
        { label: 'Model', value: 'Arduino Uno R3', icon: '🔧' },
        { label: 'Mikroişlemci', value: 'ATmega328P', icon: '💾' },
        { label: 'Çalışma Voltajı', value: '5', unit: 'V', icon: '⚡' },
        { label: 'Giriş Voltajı', value: '7-12', unit: 'V', icon: '🔌' },
        { label: 'Dijital I/O Pinleri', value: '14', icon: '📍' },
        { label: 'Analog Giriş Pinleri', value: '6', icon: '📊' },
        { label: 'Flash Bellek', value: '32', unit: 'KB', icon: '💽' },
        { label: 'SRAM', value: '2', unit: 'KB', icon: '🧠' },
        { label: 'EEPROM', value: '1', unit: 'KB', icon: '💾' }
      ]
    },
    {
      title: 'Fiziksel Özellikler',
      specifications: [
        { label: 'Boyutlar', value: '68.6 x 53.4', unit: 'mm', icon: '📏' },
        { label: 'Ağırlık', value: '25', unit: 'g', icon: '⚖️' },
        { label: 'Konnektör Tipi', value: 'USB Type-B', icon: '🔗' },
        { label: 'Güç Konnektörü', value: '2.1mm Jack', icon: '🔌' }
      ]
    },
    {
      title: 'Çevre Koşulları',
      specifications: [
        { label: 'Çalışma Sıcaklığı', value: '-40 to +85', unit: '°C', icon: '🌡️' },
        { label: 'Nem Oranı', value: '5-95', unit: '%', icon: '💧' },
        { label: 'Koruma Sınıfı', value: 'IP20', icon: '🛡️' }
      ]
    }
  ]

  return (
    <TechnicalSpecifications
      productName="Arduino Uno R3"
      specifications={exampleSpecs}
      datasheetUrl="/datasheets/arduino-uno-r3.pdf"
      manualUrl="/manuals/arduino-uno-r3-manual.pdf"
    />
  )
} 