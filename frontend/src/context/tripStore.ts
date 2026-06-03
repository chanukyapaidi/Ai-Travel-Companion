import { create } from 'zustand';
import { Trip } from '../types';

interface TripState {
  trips: Trip[];
  isLoading: boolean;
  error: string | null;
  setTrips: (trips: Trip[]) => void;
  addTrip: (trip: Trip) => void;
  updateTrip: (tripId: string, data: Partial<Trip>) => void;
  removeTrip: (tripId: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (err: string | null) => void;
}

export const useTripStore = create<TripState>((set) => ({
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
