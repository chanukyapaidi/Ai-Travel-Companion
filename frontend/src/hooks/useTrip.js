import { useCallback } from 'react';
import { tripService } from '../services';
import toast from 'react-hot-toast';
import useTripStore from '../context/tripStore';
export const useTrip = () => {
    const trips = useTripStore((s) => s.trips);
    const isLoading = useTripStore((s) => s.isLoading);
    const error = useTripStore((s) => s.error);
    const setTrips = useTripStore((s) => s.setTrips);
    const addTripToStore = useTripStore((s) => s.addTrip);
    const updateTripInStore = useTripStore((s) => s.updateTrip);
    const removeTripFromStore = useTripStore((s) => s.removeTrip);
    const setLoading = useTripStore((s) => s.setLoading);
    const setError = useTripStore((s) => s.setError);
    const fetchTrips = useCallback(async (status) => {
        setLoading(true);
        setError(null);
        try {
            const data = await tripService.getTrips(status);
            setTrips(data);
            return data;
        }
        catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to fetch trips';
            setError(errorMsg);
            toast.error(errorMsg);
        }
        finally {
            setLoading(false);
        }
    }, [setTrips, setLoading, setError]);
    const createTrip = useCallback(async (tripData) => {
        setLoading(true);
        setError(null);
        try {
            const trip = await tripService.createTrip(tripData);
            addTripToStore(trip);
            toast.success('Trip created successfully!');
            return trip;
        }
        catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to create trip';
            setError(errorMsg);
            toast.error(errorMsg);
        }
        finally {
            setLoading(false);
        }
    }, [addTripToStore, setLoading, setError]);
    const updateTrip = useCallback(async (tripId, data) => {
        setLoading(true);
        setError(null);
        try {
            const updatedTrip = await tripService.updateTrip(tripId, data);
            updateTripInStore(tripId, updatedTrip);
            toast.success('Trip updated successfully!');
            return updatedTrip;
        }
        catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to update trip';
            setError(errorMsg);
            toast.error(errorMsg);
        }
        finally {
            setLoading(false);
        }
    }, [updateTripInStore, setLoading, setError]);
    const deleteTrip = useCallback(async (tripId) => {
        setLoading(true);
        setError(null);
        try {
            await tripService.deleteTrip(tripId);
            removeTripFromStore(tripId);
            toast.success('Trip deleted successfully!');
        }
        catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to delete trip';
            setError(errorMsg);
            toast.error(errorMsg);
        }
        finally {
            setLoading(false);
        }
    }, [removeTripFromStore, setLoading, setError]);
    const generateItinerary = useCallback(async (tripId) => {
        setLoading(true);
        setError(null);
        try {
            const updatedTrip = await tripService.generateItinerary(tripId);
            updateTripInStore(tripId, updatedTrip);
            toast.success('AI Itinerary generated successfully!');
            return updatedTrip;
        }
        catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to generate itinerary';
            setError(errorMsg);
            toast.error(errorMsg);
        }
        finally {
            setLoading(false);
        }
    }, [updateTripInStore, setLoading, setError]);
    return {
        trips,
        isLoading,
        error,
        fetchTrips,
        createTrip,
        updateTrip,
        deleteTrip,
        generateItinerary,
    };
};
