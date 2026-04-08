// Cost calculation utilities for Trip2Powder

import { Trip, CostBreakdown, CostEstimate } from './types'

// Default costs (in USD, can be customized per country later)
export const DEFAULT_COSTS = {
  HOTEL_PER_NIGHT: 120,
  LIFT_PASS_PER_DAY: 70,
  RENTAL_PER_DAY: 50,
  FOOD_PER_DAY: 40,
  TRANSPORT: 150, // Base transport cost
}

/**
 * Calculate the number of days in a trip
 */
export const calculateTripDays = (startDate: string, endDate: string): number => {
  const start = new Date(startDate)
  const end = new Date(endDate)
  const diffTime = Math.abs(end.getTime() - start.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
  return diffDays
}

/**
 * Calculate cost breakdown for a trip
 */
export const calculateCostBreakdown = (trip: Trip): CostBreakdown => {
  const tripDays = calculateTripDays(trip.startDate, trip.endDate)
  
  const hotelCost = DEFAULT_COSTS.HOTEL_PER_NIGHT * tripDays
  const liftPassCost = DEFAULT_COSTS.LIFT_PASS_PER_DAY * trip.skiDays
  const rentalCost = trip.rentalNeeded ? DEFAULT_COSTS.RENTAL_PER_DAY * trip.skiDays : 0
  const foodCost = DEFAULT_COSTS.FOOD_PER_DAY * tripDays
  const transportCost = DEFAULT_COSTS.TRANSPORT

  const totalCost = hotelCost + liftPassCost + rentalCost + foodCost + transportCost

  return {
    hotelCost,
    liftPassCost,
    rentalCost,
    foodCost,
    transportCost,
    totalCost,
  }
}

/**
 * Generate a complete cost estimate
 */
export const generateCostEstimate = (trip: Trip): CostEstimate => {
  const breakdown = calculateCostBreakdown(trip)
  const tripDays = calculateTripDays(trip.startDate, trip.endDate)
  const costPerDay = breakdown.totalCost / tripDays
  const costPerSkiDay = breakdown.totalCost / trip.skiDays

  return {
    trip,
    breakdown,
    costPerDay,
    costPerSkiDay,
  }
}

/**
 * Format currency for display
 */
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

/**
 * Check if trip is within budget
 */
export const isWithinBudget = (trip: Trip): boolean => {
  const breakdown = calculateCostBreakdown(trip)
  return breakdown.totalCost <= trip.budget
}

/**
 * Calculate budget surplus/deficit
 */
export const calculateBudgetDifference = (trip: Trip): number => {
  const breakdown = calculateCostBreakdown(trip)
  return trip.budget - breakdown.totalCost
}
