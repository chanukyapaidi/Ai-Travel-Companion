import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTrip } from '../hooks/useTrip';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { CardSkeleton } from '../components/Skeleton';
import { formatCurrency, formatDate } from '../utils/format';
export const Dashboard = () => {
    const { trips, isLoading, fetchTrips } = useTrip();
    const [stats, setStats] = useState({ totalTrips: 0, upcomingTrips: 0, totalBudget: 0 });
    useEffect(() => {
        fetchTrips();
    }, []);
    useEffect(() => {
        const now = new Date();
        const upcomingTrips = trips.filter((trip) => new Date(trip.startDate) > now);
        const totalBudget = trips.reduce((sum, trip) => sum + trip.budget.total, 0);
        setStats({
            totalTrips: trips.length,
            upcomingTrips: upcomingTrips.length,
            totalBudget,
        });
    }, [trips]);
    const navigate = useNavigate();
    const handleCreate = () => navigate('/trips/create');
    return (_jsxs("div", { className: "space-y-8", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs(motion.div, { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, children: [_jsx("h1", { className: "text-3xl font-bold", children: "Dashboard" }), _jsx("p", { className: "text-muted-foreground mt-1", children: "Welcome back! Here's your travel overview" })] }), _jsxs(Button, { className: "gap-2", onClick: handleCreate, children: [_jsx(Plus, { className: "w-5 h-5" }), "New Trip"] })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: isLoading ? (_jsxs(_Fragment, { children: [_jsx(CardSkeleton, {}), _jsx(CardSkeleton, {}), _jsx(CardSkeleton, {})] })) : (_jsxs(_Fragment, { children: [_jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0 }, children: _jsx(Card, { children: _jsxs(CardContent, { className: "space-y-2", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Total Trips" }), _jsx("p", { className: "text-3xl font-bold", children: stats.totalTrips })] }) }) }), _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.1 }, children: _jsx(Card, { children: _jsxs(CardContent, { className: "space-y-2", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Upcoming" }), _jsx("p", { className: "text-3xl font-bold text-primary", children: stats.upcomingTrips })] }) }) }), _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.2 }, children: _jsx(Card, { children: _jsxs(CardContent, { className: "space-y-2", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Total Budget" }), _jsx("p", { className: "text-3xl font-bold", children: formatCurrency(stats.totalBudget) })] }) }) })] })) }), _jsx("div", { children: _jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.3 }, children: [_jsx("h2", { className: "text-2xl font-bold mb-4", children: "Recent Trips" }), isLoading ? (_jsx(CardSkeleton, {})) : trips.length === 0 ? (_jsx(Card, { children: _jsxs(CardContent, { className: "py-12 text-center", children: [_jsx(MapPin, { className: "w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" }), _jsx("p", { className: "text-muted-foreground mb-4", children: "No trips yet. Create your first trip!" }), _jsx(Button, { onClick: handleCreate, children: "Create Trip" })] }) })) : (_jsx("div", { className: "grid gap-4", children: trips.slice(0, 5).map((trip, index) => (_jsx(motion.div, { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.3 + index * 0.1 }, children: _jsx(Card, { className: "hover:shadow-md transition-shadow cursor-pointer", children: _jsxs(CardContent, { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-semibold text-lg", children: trip.title }), _jsxs("p", { className: "text-sm text-muted-foreground flex items-center gap-2", children: [_jsx(MapPin, { className: "w-4 h-4" }), trip.destination, " \u2022 ", trip.days, " days"] }), _jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [formatDate(trip.startDate), " - ", formatDate(trip.endDate)] })] }), _jsxs("div", { className: "text-right", children: [_jsx("p", { className: "font-semibold", children: formatCurrency(trip.budget.total) }), _jsx("p", { className: `text-sm ${trip.status === 'completed'
                                                            ? 'text-green-600'
                                                            : trip.status === 'ongoing'
                                                                ? 'text-blue-600'
                                                                : 'text-yellow-600'}`, children: trip.status })] })] }) }) }, trip._id))) }))] }) })] }));
};
