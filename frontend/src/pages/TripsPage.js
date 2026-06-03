import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { useTrip } from '../hooks/useTrip';
import { TripCard } from '../components/TripCard';
import { Card } from '../components/Card';
import { CardContent } from '../components/Card';
import { MapPin } from 'lucide-react';
export const TripsPage = () => {
    const { trips, fetchTrips, isLoading, deleteTrip } = useTrip();
    useEffect(() => {
        fetchTrips();
    }, [fetchTrips]);
    if (isLoading) {
        return _jsx(Card, { children: _jsx(CardContent, { className: "py-12 text-center", children: "Loading trips..." }) });
    }
    if (trips.length === 0) {
        return (_jsx(Card, { children: _jsxs(CardContent, { className: "py-12 text-center", children: [_jsx(MapPin, { className: "mx-auto mb-4 h-12 w-12 text-muted-foreground" }), _jsx("p", { className: "text-muted-foreground", children: "No trips found. Create one to get started." })] }) }));
    }
    return (_jsx("div", { className: "grid gap-4", children: trips.map((trip) => (_jsx(TripCard, { trip: trip, onDelete: deleteTrip }, trip._id))) }));
};
export default TripsPage;
