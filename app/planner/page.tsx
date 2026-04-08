'use client'

import { useState, useEffect } from 'react'
import { Trip } from '@/lib/types'
import { generateCostEstimate, formatCurrency, isWithinBudget } from '@/lib/calculations'
import { storageUtils } from '@/lib/storage'
import { ClipboardList, Calendar, MapPin, Calculator, Save, AlertCircle, CheckCircle2, Ticket, Tent, Utensils, Car, Snowflake, Bookmark } from 'lucide-react'

export default function PlannerPage() {
  const [trip, setTrip] = useState<Partial<Trip>>({
    destination: '',
    startDate: '',
    endDate: '',
    skiDays: 3,
    budget: 2000,
    skillLevel: 'intermediate',
    rentalNeeded: true,
    accommodationType: 'hotel',
    notes: '',
  })

  const [estimate, setEstimate] = useState<any>(null)
  const [savedTrips, setSavedTrips] = useState<Trip[]>([])
  
  useEffect(() => {
    setSavedTrips(storageUtils.getAllTrips())
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const inputValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value

    setTrip(prev => ({
      ...prev,
      [name]: name === 'skiDays' || name === 'budget' ? Number(value) : inputValue,
    }))
  }

  const handleCalculate = () => {
    if (!trip.destination || !trip.startDate || !trip.endDate) {
      alert('Please fill in all required fields')
      return
    }

    const fullTrip: Trip = {
      id: Date.now().toString(),
      destination: trip.destination || '',
      startDate: trip.startDate || '',
      endDate: trip.endDate || '',
      skiDays: trip.skiDays || 3,
      budget: trip.budget || 2000,
      skillLevel: trip.skillLevel as 'beginner' | 'intermediate' | 'advanced',
      rentalNeeded: trip.rentalNeeded || false,
      accommodationType: trip.accommodationType as 'hotel' | 'airbnb' | 'resort' | 'other',
      notes: trip.notes || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    setEstimate(generateCostEstimate(fullTrip))
  }

  const handleSaveTrip = () => {
    if (estimate) {
      storageUtils.saveTrip(estimate.trip)
      setSavedTrips(storageUtils.getAllTrips())
      alert('Trip saved successfully!')
    }
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
        <ClipboardList className="w-8 h-8 text-ski" />
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Plan Your Ski Trip</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
        {/* Form */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-8 rounded-2xl shadow-sm">
          <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white pb-2">Trip Details</h3>
          
          <div className="mb-5">
            <label className="flex items-center gap-2 font-semibold mb-2 text-sm uppercase tracking-wide text-gray-600 dark:text-gray-400">
              <MapPin className="w-4 h-4" /> Destination *
            </label>
            <input
              type="text"
              name="destination"
              value={trip.destination}
              onChange={handleInputChange}
              placeholder="e.g., Niseko, Aspen, Chamonix"
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="flex items-center gap-2 font-semibold mb-2 text-sm uppercase tracking-wide text-gray-600 dark:text-gray-400">
                <Calendar className="w-4 h-4" /> Start Date *
              </label>
              <input
                type="date"
                name="startDate"
                value={trip.startDate}
                onChange={handleInputChange}
                className="w-full bg-gray-50 border border-gray-300 dark:bg-gray-900 dark:border-gray-700 text-sm rounded-lg focus:ring-ski focus:border-ski block p-3"
              />
            </div>
            <div>
              <label className="flex items-center gap-2 font-semibold mb-2 text-sm uppercase tracking-wide text-gray-600 dark:text-gray-400">
                <Calendar className="w-4 h-4" /> End Date *
              </label>
              <input
                type="date"
                name="endDate"
                value={trip.endDate}
                onChange={handleInputChange}
                className="w-full bg-gray-50 border border-gray-300 dark:bg-gray-900 dark:border-gray-700 text-sm rounded-lg focus:ring-ski focus:border-ski block p-3"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 mb-5">
            <div>
              <label className="flex items-center gap-2 font-semibold mb-2 text-sm uppercase tracking-wide text-gray-600 dark:text-gray-400">
                <Snowflake className="w-4 h-4" /> Ski Days
              </label>
              <input
                type="number"
                name="skiDays"
                min="1"
                value={trip.skiDays}
                onChange={handleInputChange}
                className="w-full bg-gray-50 border border-gray-300 dark:bg-gray-900 dark:border-gray-700 text-sm rounded-lg focus:ring-ski focus:border-ski block p-3"
              />
            </div>
            <div>
              <label className="block font-semibold mb-2 text-sm uppercase tracking-wide text-gray-600 dark:text-gray-400">Budget ($)</label>
              <input
                type="number"
                name="budget"
                min="0"
                value={trip.budget}
                onChange={handleInputChange}
                className="w-full bg-gray-50 border border-gray-300 dark:bg-gray-900 dark:border-gray-700 text-sm rounded-lg focus:ring-ski focus:border-ski block p-3"
              />
            </div>
          </div>

          <div className="mb-5">
            <label className="block font-semibold mb-2 text-sm uppercase tracking-wide text-gray-600 dark:text-gray-400">Skill Level</label>
            <select
              name="skillLevel"
              value={trip.skillLevel}
              onChange={handleInputChange}
              className="w-full bg-gray-50 border border-gray-300 dark:bg-gray-900 dark:border-gray-700 text-sm rounded-lg focus:ring-ski focus:border-ski block p-3"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="mb-5">
            <label className="block font-semibold mb-2 text-sm uppercase tracking-wide text-gray-600 dark:text-gray-400">Accommodation Type</label>
            <select
              name="accommodationType"
              value={trip.accommodationType}
              onChange={handleInputChange}
              className="w-full bg-gray-50 border border-gray-300 dark:bg-gray-900 dark:border-gray-700 text-sm rounded-lg focus:ring-ski focus:border-ski block p-3"
            >
              <option value="hotel">Hotel</option>
              <option value="airbnb">Airbnb</option>
              <option value="resort">Resort</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <input
                type="checkbox"
                name="rentalNeeded"
                checked={trip.rentalNeeded}
                onChange={handleInputChange}
                className="w-5 h-5 text-ski border-gray-300 dark:border-gray-600 rounded bg-gray-50 focus:ring-3 focus:ring-ski"
              />
              <span className="ml-3 font-semibold text-gray-900 dark:text-gray-100">Need equipment rental?</span>
            </label>
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2 text-sm uppercase tracking-wide text-gray-600 dark:text-gray-400">Notes</label>
            <textarea
              name="notes"
              value={trip.notes}
              onChange={handleInputChange}
              placeholder="Add any additional notes..."
              rows={4}
              className="w-full bg-gray-50 border border-gray-300 dark:bg-gray-900 dark:border-gray-700 text-sm rounded-lg focus:ring-ski focus:border-ski block p-3 resize-none"
            />
          </div>

          <button
            onClick={handleCalculate}
            className="w-full bg-ski text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition flex justify-center items-center gap-2"
          >
            <Calculator className="w-5 h-5" /> Calculate Estimate
          </button>
        </div>

        {/* Results */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm flex flex-col h-full">
          {estimate ? (
            <div className="p-8 flex-grow flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Calculator className="w-6 h-6 text-ski" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Cost Breakdown</h3>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-700/50">
                  <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                    <Tent className="w-5 h-5 text-gray-400" />
                    <span>Hotel ({estimate.trip.startDate ? new Date(estimate.trip.endDate).getDate() - new Date(estimate.trip.startDate).getDate() + 1 : 0} nights)</span>
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white">{formatCurrency(estimate.breakdown.hotelCost)}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-700/50">
                  <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                    <Ticket className="w-5 h-5 text-gray-400" />
                    <span>Lift Passes ({estimate.trip.skiDays} days)</span>
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white">{formatCurrency(estimate.breakdown.liftPassCost)}</span>
                </div>
                {estimate.breakdown.rentalCost > 0 && (
                  <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-700/50">
                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                      <Bookmark className="w-5 h-5 text-gray-400" />
                      <span>Equipment Rental</span>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white">{formatCurrency(estimate.breakdown.rentalCost)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-700/50">
                  <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                    <Utensils className="w-5 h-5 text-gray-400" />
                    <span>Food & Meals</span>
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white">{formatCurrency(estimate.breakdown.foodCost)}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-700/50">
                  <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                    <Car className="w-5 h-5 text-gray-400" />
                    <span>Transportation</span>
                  </div>
                  <span className="font-bold text-gray-900 dark:text-white">{formatCurrency(estimate.breakdown.transportCost)}</span>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 p-6 rounded-xl mb-6">
                <div className="flex justify-between items-end mb-4">
                  <span className="font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-widest text-sm">Total Estimated Cost</span>
                  <span className="text-4xl font-extrabold text-ski">{formatCurrency(estimate.breakdown.totalCost)}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-blue-200 dark:border-blue-800/30">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Per Day</p>
                  <p className="text-sm font-bold text-right text-gray-900 dark:text-white">{formatCurrency(estimate.costPerDay)}</p>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Per Ski Day</p>
                  <p className="text-sm font-bold text-right text-gray-900 dark:text-white">{formatCurrency(estimate.costPerSkiDay)}</p>
                </div>
              </div>

              <div className={`p-4 rounded-xl mb-8 flex items-start gap-3 border ${
                isWithinBudget(estimate.trip) 
                  ? 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800/40 dark:text-green-300' 
                  : 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800/40 dark:text-red-300'
              }`}>
                {isWithinBudget(estimate.trip) ? (
                  <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-6 h-6 shrink-0 mt-0.5" />
                )}
                <div>
                  <strong className="block mb-1">
                    {isWithinBudget(estimate.trip) ? 'Within budget!' : 'Budget Exceeded'}
                  </strong>
                  <span className="text-sm opacity-90">
                    {isWithinBudget(estimate.trip) 
                      ? `${formatCurrency(estimate.trip.budget - estimate.breakdown.totalCost)} remaining from your budget.`
                      : `Over budget by ${formatCurrency(estimate.breakdown.totalCost - estimate.trip.budget)}.`
                    }
                  </span>
                </div>
              </div>

              <div className="mt-auto">
                <button
                  onClick={handleSaveTrip}
                  className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition flex justify-center items-center gap-2"
                >
                  <Save className="w-5 h-5" /> Save This Trip
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400 h-full flex flex-col items-center justify-center">
              <Calculator className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-6" />
              <p className="text-lg">Fill in your trip details and calculate to see the full cost breakdown.</p>
            </div>
          )}
        </div>
      </div>

      {/* Saved Trips */}
      {savedTrips.length > 0 && (
        <div className="mt-16 pt-12 border-t border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3 mb-8">
            <Bookmark className="w-6 h-6 text-ski" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Your Saved Trips</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {savedTrips.map(trip => (
              <div key={trip.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-2xl shadow-sm hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white truncate">{trip.destination}</h4>
                  <div className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-ski text-xs font-bold rounded-full uppercase tracking-wider">
                    {trip.skillLevel}
                  </div>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 opacity-70" />
                    <span>{new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Snowflake className="w-4 h-4 opacity-70" />
                    <span>{trip.skiDays} Ski Days</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

