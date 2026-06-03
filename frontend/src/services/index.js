import api from '../utils/api';
// Auth Services
export const authService = {
    register: async (data) => {
        const response = await api.post('/auth/register', data);
        return response.data;
    },
    login: async (data) => {
        const url = '/auth/login';
        const requestUrl = `${api.defaults.baseURL}${url}`;
        console.log('Login URL:', requestUrl);
        console.log('Payload:', data);
        const response = await api.post(url, data);
        return response.data;
    },
    getCurrentUser: async () => {
        const response = await api.get('/auth/me');
        return response.data.user;
    },
    updateProfile: async (data) => {
        const response = await api.put('/auth/profile', data);
        return response.data.user;
    },
    changePassword: async (data) => {
        const response = await api.put('/auth/change-password', data);
        return response.data;
    },
};
export const tourismService = {
    getStates: async () => {
        const response = await api.get('/states');
        return response.data.states;
    },
    getStateByCode: async (code) => {
        const response = await api.get(`/states/${code}`);
        return response.data;
    },
    getDestinations: async (params) => {
        const response = await api.get('/destinations', {
            params,
        });
        return response.data.destinations;
    },
    getDestinationById: async (id) => {
        const response = await api.get(`/destinations/${id}`);
        return response.data.destination;
    },
    searchDestinations: async (query, state, category) => {
        const response = await api.get('/destinations/search', {
            params: { query, state, category },
        });
        return response.data.destinations;
    },
};
// Trip Services
export const tripService = {
    createTrip: async (data) => {
        const response = await api.post('/trips/create', data);
        return response.data.trip;
    },
    getTrips: async (status) => {
        const response = await api.get('/trips', {
            params: { status },
        });
        return response.data.trips;
    },
    getTripById: async (tripId) => {
        const response = await api.get(`/trips/${tripId}`);
        return response.data.trip;
    },
    updateTrip: async (tripId, data) => {
        const response = await api.put(`/trips/${tripId}`, data);
        return response.data.trip;
    },
    deleteTrip: async (tripId) => {
        const response = await api.delete(`/trips/${tripId}`);
        return response.data;
    },
    generateItinerary: async (tripId) => {
        const response = await api.post(`/trips/${tripId}/generate-itinerary`);
        return response.data.trip;
    },
    getTripDashboard: async (tripId) => {
        const response = await api.get(`/trips/${tripId}/dashboard`);
        return response.data.dashboard;
    },
    shareTrip: async (tripId) => {
        const response = await api.patch(`/trips/${tripId}/share`);
        return response.data;
    },
};
// Expense Services
export const expenseService = {
    addExpense: async (tripId, data) => {
        const response = await api.post(`/expenses/${tripId}/add`, data);
        return response.data.expense;
    },
    getTripExpenses: async (tripId, category) => {
        const response = await api.get(`/expenses/${tripId}`, {
            params: { category },
        });
        return response.data;
    },
    updateExpense: async (expenseId, data) => {
        const response = await api.put(`/expenses/${expenseId}`, data);
        return response.data.expense;
    },
    deleteExpense: async (expenseId) => {
        const response = await api.delete(`/expenses/${expenseId}`);
        return response.data;
    },
    getAnalytics: async (tripId) => {
        const response = await api.get(`/expenses/${tripId}/analytics`);
        return response.data.analytics;
    },
};
// Favorite Services
export const favoriteService = {
    addFavorite: async (data) => {
        const response = await api.post('/favorites', data);
        return response.data.favorite;
    },
    getFavorites: async (destination, type) => {
        const response = await api.get('/favorites', {
            params: { destination, type },
        });
        return response.data.favorites;
    },
    removeFavorite: async (favoriteId) => {
        const response = await api.delete(`/favorites/${favoriteId}`);
        return response.data;
    },
    updateFavorite: async (favoriteId, data) => {
        const response = await api.put(`/favorites/${favoriteId}`, data);
        return response.data.favorite;
    },
};
// AI Services
export const aiService = {
    chat: async (messages) => {
        const response = await api.post('/ai/chat', { messages });
        return response.data.message;
    },
    generateItinerary: async (payload) => {
        const response = await api.post('/ai/generate-itinerary', payload);
        return response.data;
    },
    getDestinationTips: async (destination) => {
        const response = await api.get(`/ai/destination-tips/${destination}`);
        return response.data.tips;
    },
    generatePackingList: async (data) => {
        const response = await api.post('/ai/packing-list', data);
        return response.data.packingList;
    },
    getVisaAdvice: async (data) => {
        const response = await api.post('/ai/visa-advice', data);
        return response.data.advice;
    },
};
