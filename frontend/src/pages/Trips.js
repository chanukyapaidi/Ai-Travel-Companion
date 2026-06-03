import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, Trash2, MapPin } from 'lucide-react';
import { useTrip } from '../hooks/useTrip';
import { Button } from '../components/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Input } from '../components/Input';
import { formatCurrency, formatDate, getDaysDifference } from '../utils/format';
import { useAuthStore } from '../context/store';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
const initialFormState = {
    title: '',
    destination: 'India',
    description: '',
    startDate: '',
    endDate: '',
    budgetTotal: '',
    travelStyle: 'budget',
    interests: '',
};
export const Trips = () => {
    const { trips, isLoading, fetchTrips, createTrip, deleteTrip } = useTrip();
    const token = useAuthStore((s) => s.token);
    const navigate = useNavigate();
    const [formValues, setFormValues] = useState(initialFormState);
    const [formErrors, setFormErrors] = useState({});
    const formRef = useRef(null);
    useEffect(() => {
        if (token) {
            fetchTrips();
        }
    }, [fetchTrips, token]);
    const upcomingCount = useMemo(() => trips.filter((trip) => new Date(trip.startDate) > new Date()).length, [trips]);
    const totalBudget = useMemo(() => trips.reduce((sum, trip) => sum + trip.budget.total, 0), [trips]);
    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormValues((prev) => ({ ...prev, [name]: value }));
    };
    const validate = () => {
        const errors = {};
        if (!formValues.title.trim())
            errors.title = 'Title is required';
        if (!formValues.destination.trim())
            errors.destination = 'Destination is required';
        if (!formValues.startDate)
            errors.startDate = 'Start date is required';
        if (!formValues.endDate)
            errors.endDate = 'End date is required';
        if (!formValues.budgetTotal || Number(formValues.budgetTotal) <= 0)
            errors.budgetTotal = 'Budget must be greater than zero';
        if (formValues.startDate && formValues.endDate && new Date(formValues.endDate) < new Date(formValues.startDate))
            errors.endDate = 'End date must be after start date';
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!validate()) {
            return;
        }
        const days = Math.max(1, getDaysDifference(formValues.startDate, formValues.endDate));
        await createTrip({
            title: formValues.title,
            destination: formValues.destination,
            description: formValues.description,
            startDate: formValues.startDate,
            endDate: formValues.endDate,
            days,
            budget: {
                total: Number(formValues.budgetTotal),
                currency: 'USD',
                spent: 0,
            },
            travelStyle: formValues.travelStyle,
            interests: formValues.interests
                .split(',')
                .map((value) => value.trim())
                .filter(Boolean),
            status: 'planning',
            isPublic: false,
            aiGenerated: false,
        });
        setFormValues(initialFormState);
        setFormErrors({});
    };
    const handleAddClick = () => {
        if (!token) {
            toast.error('Please sign in to add a trip');
            navigate('/login');
            return;
        }
        // Scroll to the create trip form and focus the title input
        if (formRef.current) {
            formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
            const firstInput = formRef.current.querySelector('input[name="title"]');
            firstInput?.focus();
        }
    };
    return (_jsxs("div", { className: "space-y-8", children: [_jsxs("div", { className: "flex flex-col gap-3 md:flex-row md:items-center md:justify-between", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-3xl font-bold", children: "My Trips" }), _jsx("p", { className: "text-muted-foreground", children: "Manage your trips, budgets, and itinerary details from one place." })] }), _jsxs(Button, { className: "gap-2", onClick: handleAddClick, children: [_jsx(Plus, { className: "w-4 h-4" }), " Add trip"] })] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [_jsx(Card, { children: _jsxs(CardContent, { className: "space-y-2", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Total trips" }), _jsx("p", { className: "text-3xl font-bold", children: trips.length })] }) }), _jsx(Card, { children: _jsxs(CardContent, { className: "space-y-2", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Upcoming trips" }), _jsx("p", { className: "text-3xl font-bold text-primary", children: upcomingCount })] }) }), _jsx(Card, { children: _jsxs(CardContent, { className: "space-y-2", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Total budget" }), _jsx("p", { className: "text-3xl font-bold", children: formatCurrency(totalBudget) })] }) })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx(CardTitle, { children: "Create a new trip" }) }), _jsxs("form", { ref: formRef, onSubmit: handleSubmit, className: "grid gap-6 md:grid-cols-2", children: [_jsx(Input, { label: "Trip title", name: "title", value: formValues.title, onChange: handleChange, error: formErrors.title, placeholder: "Weekend in Lisbon" }), _jsx(Input, { label: "Destination", name: "destination", value: formValues.destination, onChange: handleChange, error: formErrors.destination, placeholder: "Lisbon, Portugal" }), _jsx(Input, { label: "Start date", type: "date", name: "startDate", value: formValues.startDate, onChange: handleChange, error: formErrors.startDate }), _jsx(Input, { label: "End date", type: "date", name: "endDate", value: formValues.endDate, onChange: handleChange, error: formErrors.endDate }), _jsx(Input, { label: "Budget total", name: "budgetTotal", type: "number", step: "0.01", value: formValues.budgetTotal, onChange: handleChange, error: formErrors.budgetTotal, placeholder: "1200" }), _jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "block text-sm font-medium text-foreground", children: "Travel style" }), _jsxs("select", { name: "travelStyle", value: formValues.travelStyle, onChange: handleChange, className: "w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent", children: [_jsx("option", { value: "budget", children: "Budget" }), _jsx("option", { value: "moderate", children: "Moderate" }), _jsx("option", { value: "luxury", children: "Luxury" })] })] }), _jsx(Input, { label: "Interests", name: "interests", value: formValues.interests, onChange: handleChange, helperText: "Comma-separated interests, e.g. food, culture, beaches" }), _jsx("div", { className: "md:col-span-2", children: _jsx(Input, { label: "Description", name: "description", value: formValues.description, onChange: handleChange, placeholder: "Add a short trip overview" }) }), _jsx("div", { className: "md:col-span-2 flex justify-end", children: _jsx(Button, { type: "submit", children: "Save trip" }) })] })] }), _jsx("div", { className: "space-y-4", children: isLoading ? (_jsx(Card, { children: _jsx(CardContent, { className: "py-12 text-center text-muted-foreground", children: "Loading trips..." }) })) : trips.length === 0 ? (_jsx(Card, { children: _jsxs(CardContent, { className: "py-12 text-center", children: [_jsx(MapPin, { className: "mx-auto mb-4 h-12 w-12 text-muted-foreground" }), _jsx("p", { className: "text-muted-foreground", children: "No trips found. Create one to get started." })] }) })) : (_jsx("div", { className: "grid gap-4", children: trips.map((trip) => (_jsx(Card, { children: _jsxs(CardContent, { className: "space-y-4", children: [_jsxs("div", { className: "flex flex-col gap-3 md:flex-row md:items-start md:justify-between", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-xl font-semibold", children: trip.title }), _jsx("p", { className: "text-sm text-muted-foreground mt-1", children: trip.destination })] }), _jsxs("div", { className: "text-right", children: [_jsx("p", { className: "font-semibold", children: formatCurrency(trip.budget.total, trip.budget.currency) }), _jsx("p", { className: "text-sm text-muted-foreground", children: trip.status })] })] }), _jsxs("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-3", children: [_jsxs("div", { className: "rounded-lg border border-border bg-muted p-3", children: [_jsx("p", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Dates" }), _jsxs("p", { className: "text-sm", children: [formatDate(trip.startDate), " \u2014 ", formatDate(trip.endDate)] })] }), _jsxs("div", { className: "rounded-lg border border-border bg-muted p-3", children: [_jsx("p", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Days" }), _jsx("p", { className: "text-sm", children: trip.days })] }), _jsxs("div", { className: "rounded-lg border border-border bg-muted p-3", children: [_jsx("p", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Style" }), _jsx("p", { className: "text-sm capitalize", children: trip.travelStyle })] })] }), _jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: trip.description || 'No description available.' }), _jsxs(Button, { variant: "destructive", size: "sm", onClick: () => deleteTrip(trip._id), children: [_jsx(Trash2, { className: "w-4 h-4 mr-2" }), " Remove"] })] })] }) }, trip._id))) })) })] }));
};
