// TypeScript types for Trip2Powder

export interface Trip {
  id: string
  destination: string
  startDate: string
  endDate: string
  skiDays: number
  budget: number
  skillLevel: 'beginner' | 'intermediate' | 'advanced'
  rentalNeeded: boolean
  accommodationType: 'hotel' | 'airbnb' | 'resort' | 'other'
  notes: string
  createdAt: string
  updatedAt: string
}

export interface CostBreakdown {
  hotelCost: number
  liftPassCost: number
  rentalCost: number
  foodCost: number
  transportCost: number
  totalCost: number
}

export interface CostEstimate {
  trip: Trip
  breakdown: CostBreakdown
  costPerDay: number
  costPerSkiDay: number
}

export interface ChecklistItem {
  id: string
  category: 'safety' | 'clothing' | 'essentials' | 'other'
  name: string
  checked: boolean
}

export interface PatchNote {
  version: string
  releaseDate: string
  features: string[]
  improvements: string[]
  bugFixes: string[]
}
