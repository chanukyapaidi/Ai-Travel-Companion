export interface User {
  _id: string;
  name: string;
  email: string;
  profileImage?: string;
  bio?: string;
  travelPreferences: {
    favoriteDestinations: string[];
    preferredBudget: 'budget' | 'moderate' | 'luxury';
    preferredTravelStyle: string[];
    interests: string[];
  };
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StateInfo {
  _id: string;
  name: string;
  code: string;
  region?: string;
  capital?: string;
  type: 'State' | 'Union Territory';
  description?: string;
  imageUrl?: string;
  popularDestinations?: string[];
}

export interface DestinationInfo {
  _id: string;
  name: string;
  state: string;
  city: string;
  category: string;
  description: string;
  bestTimeToVisit: string[];
  images: string[];
  attractions: { name: string; type: string; description: string }[];
  famousFoods: string[];
  budgetRange: string;
  travelTips: string[];
  nearbyAttractions: string[];
  latitude?: number;
  longitude?: number;
  tags: string[];
}

export interface DestinationSummary {
  _id: string;
  name: string;
  state: string;
  city: string;
  category: string;
  description: string;
  images: string[];
  budgetRange: string;
  tags: string[];
}

export interface StateDetailsResponse {
  success: boolean;
  state: StateInfo;
  destinations: DestinationSummary[];
}

export interface DestinationResponse {
  success: boolean;
  destination: DestinationInfo;
}

export interface SearchDestinationsResponse {
  success: boolean;
  destinations: DestinationSummary[];
}

export interface GetStatesResponse {
  success: boolean;
  states: StateInfo[];
}

export interface Activity {
  time: string;
  activity: string;
  location: string;
  cost: number;
  notes?: string;
}

export interface Meal {
  type: 'breakfast' | 'lunch' | 'dinner';
  restaurant: string;
  cuisine: string;
  estimatedCost: number;
}

export interface Accommodation {
  name: string;
  address: string;
  checkInTime?: string;
  checkOutTime?: string;
  costPerNight: number;
  amenities?: string[];
  bookingUrl?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description?: string;
  activities: Activity[];
  meals: Meal[];
  accommodation?: Accommodation;
}

export interface VisaRequirement {
  country: string;
  required: boolean;
  processingTime?: string;
  cost?: number;
  notes?: string;
}

export interface PackingCategory {
  category: string;
  items: string[];
}

export interface Trip {
  _id: string;
  userId: string;
  title: string;
  destination: string;
  description?: string;
  startDate: string; // Used as ISO string on frontend
  endDate: string; // Used as ISO string on frontend
  days: number;
  budget: {
    total: number;
    currency: string;
    spent: number;
  };
  travelStyle: 'budget' | 'moderate' | 'luxury';
  interests: string[];
  itinerary?: ItineraryDay[];
  accommodations?: any[];
  restaurants?: any[];
  attractions?: any[];
  transportation?: any[];
  tips?: string[];
  visaRequirements?: VisaRequirement[];
  packingList?: PackingCategory[];
  status: 'planning' | 'booked' | 'ongoing' | 'completed' | 'archived';
  isPublic: boolean;
  aiGenerated: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Expense {
  _id: string;
  tripId: string;
  userId: string;
  title: string;
  amount: number;
  category: 'accommodation' | 'food' | 'transport' | 'activities' | 'shopping' | 'other';
  currency: string;
  date: string;
  paymentMethod: string;
  description?: string;
  tags?: string[];
  createdAt: string;
}

export interface Favorite {
  _id: string;
  userId: string;
  destination: string;
  type: 'accommodation' | 'restaurant' | 'attraction' | 'destination';
  name: string;
  address?: string;
  rating?: number;
  imageUrl?: string;
  bookingUrl?: string;
  visited: boolean;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  count: number;
  data: T[];
}

