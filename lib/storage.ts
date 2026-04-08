// LocalStorage utility functions for Trip2Powder

import { Trip } from './types'

const STORAGE_KEY = 'trip2powder_trips'

export const storageUtils = {
  /**
   * Get all saved trips from browser storage
   */
  getAllTrips: (): Trip[] => {
    if (typeof window === 'undefined') return []
    
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error('Failed to get trips from storage:', error)
      return []
    }
  },

  /**
   * Get a specific trip by ID
   */
  getTripById: (id: string): Trip | null => {
    if (typeof window === 'undefined') return null
    
    const trips = storageUtils.getAllTrips()
    return trips.find(trip => trip.id === id) || null
  },

  /**
   * Save a new trip
   */
  saveTrip: (trip: Trip): void => {
    if (typeof window === 'undefined') return
    
    try {
      const trips = storageUtils.getAllTrips()
      const existingIndex = trips.findIndex(t => t.id === trip.id)
      
      if (existingIndex >= 0) {
        trips[existingIndex] = trip
      } else {
        trips.push(trip)
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trips))
    } catch (error) {
      console.error('Failed to save trip:', error)
    }
  },

  /**
   * Delete a trip by ID
   */
  deleteTrip: (id: string): void => {
    if (typeof window === 'undefined') return
    
    try {
      const trips = storageUtils.getAllTrips()
      const filtered = trips.filter(trip => trip.id !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    } catch (error) {
      console.error('Failed to delete trip:', error)
    }
  },

  /**
   * Clear all trips (use with caution!)
   */
  clearAllTrips: (): void => {
    if (typeof window === 'undefined') return
    
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error('Failed to clear trips:', error)
    }
  },
}
