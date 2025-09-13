'use client'

import { useState } from 'react'
import { ChevronDownIcon, FunnelIcon } from '@heroicons/react/24/outline'

interface FilterOption {
  id: string
  label: string
  count?: number
}

interface FilterGroup {
  title: string
  key: string
  options: FilterOption[]
  multiSelect?: boolean
}

const filterGroups: FilterGroup[] = [
  {
    title: 'Kategori',
    key: 'category',
    multiSelect: true,
    options: [
      { id: 'microcontrollers', label: 'Mikroişlemciler', count: 124 },
      { id: 'sensors', label: 'Sensörler', count: 89 },
      { id: 'motors', label: 'Motorlar', count: 45 },
      { id: 'displays', label: 'Displayler', count: 67 },
      { id: 'power', label: 'Güç Modülleri', count: 33 }
    ]
  },
  {
    title: 'Marka',
    key: 'brand',
    multiSelect: true,
    options: [
      { id: 'arduino', label: 'Arduino', count: 52 },
      { id: 'raspberry', label: 'Raspberry Pi', count: 28 },
      { id: 'espressif', label: 'Espressif', count: 41 },
      { id: 'adafruit', label: 'Adafruit', count: 36 },
      { id: 'sparkfun', label: 'SparkFun', count: 24 }
    ]
  },
  {
    title: 'Zorluk Seviyesi',
    key: 'difficulty',
    multiSelect: false,
    options: [
      { id: 'beginner', label: 'Başlangıç', count: 89 },
      { id: 'intermediate', label: 'Orta', count: 124 },
      { id: 'advanced', label: 'İleri', count: 67 }
    ]
  },
  {
    title: 'Fiyat Aralığı',
    key: 'price',
    multiSelect: false,
    options: [
      { id: '0-50', label: '0-50 TL', count: 156 },
      { id: '50-100', label: '50-100 TL', count: 89 },
      { id: '100-250', label: '100-250 TL', count: 67 },
      { id: '250+', label: '250+ TL', count: 45 }
    ]
  }
]

interface ElectronicComponentFilterProps {
  onFilterChange: (filters: Record<string, string[]>) => void
  className?: string
}

export default function ElectronicComponentFilter({
  onFilterChange,
  className = ''
}: ElectronicComponentFilterProps) {
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({})
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set(['category']))
  const [isOpen, setIsOpen] = useState(false)

  const handleFilterToggle = (groupKey: string, optionId: string, multiSelect: boolean) => {
    setSelectedFilters(prev => {
      const currentFilters = prev[groupKey] || []
      let newFilters: string[]

      if (multiSelect) {
        if (currentFilters.includes(optionId)) {
          newFilters = currentFilters.filter(id => id !== optionId)
        } else {
          newFilters = [...currentFilters, optionId]
        }
      } else {
        newFilters = currentFilters.includes(optionId) ? [] : [optionId]
      }

      const updated = {
        ...prev,
        [groupKey]: newFilters
      }

      onFilterChange(updated)
      return updated
    })
  }

  const toggleGroupExpansion = (groupKey: string) => {
    setExpandedGroups(prev => {
      const newSet = new Set(prev)
      if (newSet.has(groupKey)) {
        newSet.delete(groupKey)
      } else {
        newSet.add(groupKey)
      }
      return newSet
    })
  }

  const clearAllFilters = () => {
    setSelectedFilters({})
    onFilterChange({})
  }

  const getActiveFilterCount = () => {
    return Object.values(selectedFilters).reduce((count, filters) => count + filters.length, 0)
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm border ${className}`}>
      {/* Mobile filter toggle */}
      <div className="lg:hidden border-b p-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full text-left"
        >
          <div className="flex items-center space-x-2">
            <FunnelIcon className="h-5 w-5 text-gray-400" />
            <span className="font-medium">Filtreler</span>
            {getActiveFilterCount() > 0 && (
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                {getActiveFilterCount()}
              </span>
            )}
          </div>
          <ChevronDownIcon
            className={`h-5 w-5 text-gray-400 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Filter content */}
      <div className={`p-4 space-y-6 ${isOpen ? 'block' : 'hidden lg:block'}`}>
        {/* Clear filters button */}
        {getActiveFilterCount() > 0 && (
          <div className="flex justify-between items-center pb-4 border-b">
            <span className="text-sm text-gray-600">
              {getActiveFilterCount()} filtre aktif
            </span>
            <button
              onClick={clearAllFilters}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Temizle
            </button>
          </div>
        )}

        {/* Filter groups */}
        {filterGroups.map(group => (
          <div key={group.key} className="border-b pb-4 last:border-b-0">
            <button
              onClick={() => toggleGroupExpansion(group.key)}
              className="flex items-center justify-between w-full text-left mb-3"
            >
              <span className="font-medium text-gray-900">{group.title}</span>
              <ChevronDownIcon
                className={`h-4 w-4 text-gray-400 transition-transform ${
                  expandedGroups.has(group.key) ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedGroups.has(group.key) && (
              <div className="space-y-2">
                {group.options.map(option => (
                  <label
                    key={option.id}
                    className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-1 rounded"
                  >
                    <input
                      type={group.multiSelect ? 'checkbox' : 'radio'}
                      name={group.multiSelect ? undefined : group.key}
                      checked={(selectedFilters[group.key] || []).includes(option.id)}
                      onChange={() => handleFilterToggle(group.key, option.id, group.multiSelect!)}
                      className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700 flex-1">{option.label}</span>
                    {option.count && (
                      <span className="text-xs text-gray-500">({option.count})</span>
                    )}
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Technical specifications filter */}
        <div className="border-b pb-4">
          <h4 className="font-medium text-gray-900 mb-3">Teknik Özellikler</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Çalışma Voltajı
              </label>
              <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500">
                <option value="">Tümü</option>
                <option value="3.3v">3.3V</option>
                <option value="5v">5V</option>
                <option value="12v">12V</option>
                <option value="24v">24V</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                İletişim Protokolü
              </label>
              <select className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500">
                <option value="">Tümü</option>
                <option value="i2c">I2C</option>
                <option value="spi">SPI</option>
                <option value="uart">UART</option>
                <option value="analog">Analog</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 