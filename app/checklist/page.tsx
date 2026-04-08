'use client'

import { useState, useEffect } from 'react'
import { ChecklistItem } from '@/lib/types'
import { CheckSquare, ShieldCheck, Shirt, Briefcase, Package, Lightbulb, RefreshCw } from 'lucide-react'

const defaultChecklist: ChecklistItem[] = [
  // Safety
  { id: '1', category: 'safety', name: 'Helmet', checked: false },
  { id: '2', category: 'safety', name: 'Goggles', checked: false },
  { id: '3', category: 'safety', name: 'Sunscreen (SPF 50+)', checked: false },
  { id: '4', category: 'safety', name: 'Sunglasses', checked: false },
  
  // Clothing
  { id: '5', category: 'clothing', name: 'Ski jacket', checked: false },
  { id: '6', category: 'clothing', name: 'Ski pants', checked: false },
  { id: '7', category: 'clothing', name: 'Thermal base layers', checked: false },
  { id: '8', category: 'clothing', name: 'Warm socks', checked: false },
  { id: '9', category: 'clothing', name: 'Gloves or mittens', checked: false },
  { id: '10', category: 'clothing', name: 'Beanie/hat', checked: false },
  { id: '11', category: 'clothing', name: 'Neck warmer/balaclavas', checked: false },
  { id: '12', category: 'clothing', name: 'Warm sweaters', checked: false },
  { id: '13', category: 'clothing', name: 'Casual clothes for evening', checked: false },
  
  // Essentials
  { id: '14', category: 'essentials', name: 'Ski pass', checked: false },
  { id: '15', category: 'essentials', name: 'Travel documents (ID/Passport)', checked: false },
  { id: '16', category: 'essentials', name: 'Travel insurance', checked: false },
  { id: '17', category: 'essentials', name: 'Ski boots and skis (or rental confirmation)', checked: false },
  { id: '18', category: 'essentials', name: 'Phone/charger', checked: false },
  { id: '19', category: 'essentials', name: 'Camera', checked: false },
  
  // Other
  { id: '20', category: 'other', name: 'Lip balm with SPF', checked: false },
  { id: '21', category: 'other', name: 'Moisturizer', checked: false },
  { id: '22', category: 'other', name: 'Hand warmers', checked: false },
  { id: '23', category: 'other', name: 'Medications/first aid kit', checked: false },
  { id: '24', category: 'other', name: 'Toiletries', checked: false },
  { id: '25', category: 'other', name: 'Entertainment for evenings', checked: false },
]

export default function ChecklistPage() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>(defaultChecklist)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const stored = localStorage.getItem('trip2powder_checklist')
    if (stored) setChecklist(JSON.parse(stored))
  }, [])

  const toggleItem = (id: string) => {
    const updated = checklist.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    )
    setChecklist(updated)
    if (typeof window !== 'undefined') {
      localStorage.setItem('trip2powder_checklist', JSON.stringify(updated))
    }
  }

  const resetChecklist = () => {
    setChecklist(defaultChecklist)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('trip2powder_checklist')
    }
  }

  const categories = {
    safety: { label: 'Safety', icon: <ShieldCheck className="w-5 h-5 text-red-500" />, items: checklist.filter(item => item.category === 'safety') },
    clothing: { label: 'Clothing & Gear', icon: <Shirt className="w-5 h-5 text-blue-500" />, items: checklist.filter(item => item.category === 'clothing') },
    essentials: { label: 'Essentials', icon: <Briefcase className="w-5 h-5 text-amber-500" />, items: checklist.filter(item => item.category === 'essentials') },
    other: { label: 'Other Items', icon: <Package className="w-5 h-5 text-gray-500" />, items: checklist.filter(item => item.category === 'other') },
  }

  const checkedCount = checklist.filter(item => item.checked).length
  const totalCount = checklist.length
  const percentage = Math.round((checkedCount / totalCount) * 100)

  if (!isClient) return null // Prevent hydration mismatch

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <CheckSquare className="w-8 h-8 text-ski" />
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Packing Checklist</h2>
      </div>

      {/* Progress */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-2xl mb-8 shadow-sm">
        <div className="flex justify-between items-end mb-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Progress: {checkedCount} / {totalCount}</p>
          <p className="text-2xl font-bold text-ski">{percentage}% Complete</p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-700/50 h-3 rounded-full overflow-hidden">
          <div
            className="bg-green-500 h-full transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Checklist by Category */}
      <div className="space-y-6">
        {Object.entries(categories).map(([_, category]) => (
          <div key={category.label} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-2xl shadow-sm">
            <div className="flex items-center gap-3 mb-5 border-b border-gray-100 dark:border-gray-700/50 pb-3">
              {category.icon}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.label}</h3>
            </div>
            <div className="space-y-3">
              {category.items.map(item => (
                <label key={item.id} className="flex items-center p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-xl cursor-pointer border border-transparent hover:border-gray-200 dark:hover:border-gray-600 transition-all">
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleItem(item.id)}
                    className="w-5 h-5 text-ski border-gray-300 dark:border-gray-600 rounded bg-gray-50 focus:ring-3 focus:ring-ski transition-colors"
                  />
                  <span className={`ml-4 font-medium transition-all ${item.checked ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-700 dark:text-gray-200'}`}>
                    {item.name}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Reset Button */}
      <button
        onClick={resetChecklist}
        className="mt-8 w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 py-4 rounded-xl font-bold hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-red-500 transition-colors flex justify-center items-center gap-2 shadow-sm"
      >
        <RefreshCw className="w-5 h-5" /> Reset Checklist
      </button>

      <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-2xl flex gap-4">
        <Lightbulb className="w-6 h-6 text-amber-500 shrink-0" />
        <div className="text-sm text-gray-700 dark:text-gray-300">
          <p className="font-bold text-gray-900 dark:text-white mb-1">Packing Tip</p>
          <p className="leading-relaxed">Remember to pack a day before your trip to avoid forgetting items. Don't forget to check weather forecasts for your destination to determine your layering strategy!</p>
        </div>
      </div>
    </div>
  )
}
