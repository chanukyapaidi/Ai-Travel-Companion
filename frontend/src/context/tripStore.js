import { create } from 'zustand';
export const useTripStore = create((set) => ({
    trips: [],
    isLoading: false,
    error: null,
    setTrips: (trips) => set({ trips }),
    addTrip: (trip) => set((state) => ({ trips: [trip, ...state.trips] })),
    updateTrip: (tripId, data) => set((state) => ({ trips: state.trips.map((t) => (t._id === tripId ? { ...t, ...data } : t)) })),
    removeTrip: (tripId) => set((state) => ({ trips: state.trips.filter((t) => t._id !== tripId) })),
    setLoading: (loading) => set({ isLoading: loading }),
    setError: (err) => set({ error: err }),
}));
export default useTripStore;
