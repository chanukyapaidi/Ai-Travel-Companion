import api from '../utils/api';
import { AuthResponse, DestinationSummary, DestinationResponse, GetStatesResponse, SearchDestinationsResponse, StateDetailsResponse, Trip, Expense, Favorite, User } from '../types';

// Auth Services
export const authService = {
  register: async (data: { name: string; email: string; password: string; confirmPassword: string }) => {
    const response = await api.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  login: async (data: { email: string; password: string }) => {
    const url = '/auth/login';
    const requestUrl = `${api.defaults.baseURL}${url}`;
    console.log('Login URL:', requestUrl);
    console.log('Payload:', data);
    const response = await api.post<AuthResponse>(url, data);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get<{ success: boolean; user: User }>('/auth/me');
    return response.data.user;
  },

  updateProfile: async (data: Partial<User>) => {
    const response = await api.put<{ success: boolean; user: User }>('/auth/profile', data);
    return response.data.user;
  },

  changePassword: async (data: { oldPassword: string; newPassword: string }) => {
    const response = await api.put<{ success: boolean; message: string }>(
      '/auth/change-password',
      data
    );
    return response.data;
  },
};

export const tourismService = {
  getStates: async () => {
    const response = await api.get<GetStatesResponse>('/states');
    return response.data.states;
  },

  getStateByCode: async (code: string) => {
    const response = await api.get<StateDetailsResponse>(`/states/${code}`);
    return response.data;
  },

  getDestinations: async (params?: { state?: string; category?: string; tag?: string }) => {
    const response = await api.get<{ success: boolean; destinations: DestinationSummary[] }>('/destinations', {
      params,
    });
    return response.data.destinations;
  },

  getDestinationById: async (id: string) => {
    const response = await api.get<DestinationResponse>(`/destinations/${id}`);
    return response.data.destination;
  },

  searchDestinations: async (query: string, state?: string, category?: string) => {
    const response = await api.get<SearchDestinationsResponse>('/destinations/search', {
      params: { query, state, category },
    });
    return response.data.destinations;
  },
};

// Trip Services
export const tripService = {
  createTrip: async (data: any) => {
    const response = await api.post<{ success: boolean; trip: Trip }>('/trips/create', data);
    return response.data.trip;
  },

  getTrips: async (status?: string) => {
    const response = await api.get<{ success: boolean; trips: Trip[] }>('/trips', {
      params: { status },
    });
    return response.data.trips;
  },

  getTripById: async (tripId: string) => {
    const response = await api.get<{ success: boolean; trip: Trip }>(`/trips/${tripId}`);
    return response.data.trip;
  },

  updateTrip: async (tripId: string, data: Partial<Trip>) => {
    const response = await api.put<{ success: boolean; trip: Trip }>(`/trips/${tripId}`, data);
    return response.data.trip;
  },

  deleteTrip: async (tripId: string) => {
    const response = await api.delete(`/trips/${tripId}`);
    return response.data;
  },

  generateItinerary: async (tripId: string) => {
    const response = await api.post<{ success: boolean; trip: Trip }>(
      `/trips/${tripId}/generate-itinerary`
    );
    return response.data.trip;
  },

  getTripDashboard: async (tripId: string) => {
    const response = await api.get(`/trips/${tripId}/dashboard`);
    return response.data.dashboard;
  },

  shareTrip: async (tripId: string) => {
    const response = await api.patch(`/trips/${tripId}/share`);
    return response.data;
  },
};

// Expense Services
export const expenseService = {
  addExpense: async (tripId: string, data: any) => {
    const response = await api.post<{ success: boolean; expense: Expense }>(
      `/expenses/${tripId}/add`,
      data
    );
    return response.data.expense;
  },

  getTripExpenses: async (tripId: string, category?: string) => {
    const response = await api.get<{
      success: boolean;
      expenses: Expense[];
      statistics: any;
    }>(`/expenses/${tripId}`, {
      params: { category },
    });
    return response.data;
  },

  updateExpense: async (expenseId: string, data: Partial<Expense>) => {
    const response = await api.put<{ success: boolean; expense: Expense }>(
      `/expenses/${expenseId}`,
      data
    );
    return response.data.expense;
  },

  deleteExpense: async (expenseId: string) => {
    const response = await api.delete(`/expenses/${expenseId}`);
    return response.data;
  },

  getAnalytics: async (tripId: string) => {
    const response = await api.get(`/expenses/${tripId}/analytics`);
    return response.data.analytics;
  },
};

// Favorite Services
export const favoriteService = {
  addFavorite: async (data: any) => {
    const response = await api.post<{ success: boolean; favorite: Favorite }>(
      '/favorites',
      data
    );
    return response.data.favorite;
  },

  getFavorites: async (destination?: string, type?: string) => {
    const response = await api.get<{ success: boolean; favorites: Favorite[] }>(
      '/favorites',
      {
        params: { destination, type },
      }
    );
    return response.data.favorites;
  },

  removeFavorite: async (favoriteId: string) => {
    const response = await api.delete(`/favorites/${favoriteId}`);
    return response.data;
  },

  updateFavorite: async (favoriteId: string, data: Partial<Favorite>) => {
    const response = await api.put<{ success: boolean; favorite: Favorite }>(
      `/favorites/${favoriteId}`,
      data
    );
    return response.data.favorite;
  },
};

interface AIChatServiceResponse {
  success: boolean;
  message?: string | null;
}

// AI Services
export const aiService = {
  chat: async (messages: any[]) => {
    const response = await api.post<AIChatServiceResponse>('/ai/chat', { messages });
    console.log('AI Service raw API response:', response?.data);
    return response?.data?.message ?? 'I could not retrieve a chat response at this time.';
  },

  generateItinerary: async (payload: {
    query?: string;
    destination?: string;
    budget?: number;
    days?: number;
    interests?: string[];
    travelStyle?: string;
  }) => {
    const response = await api.post<{ success: boolean; itinerary: string }>('/ai/generate-itinerary', payload);
    return response.data;
  },

  getDestinationTips: async (destination: string) => {
    const response = await api.get<{ success: boolean; tips: string }>(`/ai/destination-tips/${destination}`);
    return response.data.tips;
  },

  generatePackingList: async (data: { destination: string; days: number; season: string }) => {
    const response = await api.post<{ success: boolean; packingList: any }>('/ai/packing-list', data);
    return response.data.packingList;
  },

  getVisaAdvice: async (data: { nationality: string; destination: string }) => {
    const response = await api.post<{ success: boolean; advice: string }>('/ai/visa-advice', data);
    return response.data.advice;
  },
};
