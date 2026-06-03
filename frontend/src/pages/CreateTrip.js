import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useTrip } from '../hooks/useTrip';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
export const CreateTrip = () => {
    const navigate = useNavigate();
    const { createTrip } = useTrip();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({
        title: '',
        destination: 'India',
        startDate: '',
        endDate: '',
        budgetTotal: '',
        travelers: '1',
        travelStyle: 'moderate',
        notes: '',
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((s) => ({ ...s, [name]: value }));
    };
    const validate = () => {
        if (!form.destination.trim())
            return 'Destination required';
        if (!form.startDate || !form.endDate)
            return 'Dates required';
        if (new Date(form.endDate) < new Date(form.startDate))
            return 'End date must be after start';
        if (!form.budgetTotal || Number(form.budgetTotal) <= 0)
            return 'Budget required';
        return null;
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        const err = validate();
        if (err)
            return toast.error(err);
        setIsSubmitting(true);
        const days = Math.max(1, Math.ceil((new Date(form.endDate).getTime() - new Date(form.startDate).getTime()) / (1000 * 60 * 60 * 24)));
        const tripData = {
            title: form.title || form.destination,
            destination: form.destination,
            description: form.notes,
            notes: form.notes,
            startDate: form.startDate,
            endDate: form.endDate,
            days,
            budget: {
                total: Number(form.budgetTotal),
                currency: 'USD',
                spent: 0,
            },
            travelers: Number(form.travelers),
            travelStyle: form.travelStyle,
            interests: ['general'],
            status: 'planning',
            isPublic: false,
            aiGenerated: false,
        };
        console.log('[CreateTrip] submitting trip', tripData);
        const trip = await createTrip(tripData);
        setIsSubmitting(false);
        if (trip) {
            navigate('/dashboard');
        }
    };
    return (_jsxs("div", { className: "max-w-3xl mx-auto", children: [_jsx("h1", { className: "text-2xl font-bold mb-4", children: "Create Trip" }), _jsxs("form", { onSubmit: handleSubmit, className: "grid gap-4", children: [_jsx(Input, { label: "Title", name: "title", value: form.title, onChange: handleChange }), _jsx(Input, { label: "Destination", name: "destination", value: form.destination, onChange: handleChange }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsx(Input, { label: "Start date", type: "date", name: "startDate", value: form.startDate, onChange: handleChange }), _jsx(Input, { label: "End date", type: "date", name: "endDate", value: form.endDate, onChange: handleChange })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsx(Input, { label: "Budget", type: "number", name: "budgetTotal", value: form.budgetTotal, onChange: handleChange }), _jsx(Input, { label: "Travelers", type: "number", name: "travelers", value: form.travelers, onChange: handleChange })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground", children: "Travel style" }), _jsxs("select", { name: "travelStyle", value: form.travelStyle, onChange: handleChange, className: "w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground", children: [_jsx("option", { value: "budget", children: "Budget" }), _jsx("option", { value: "moderate", children: "Moderate" }), _jsx("option", { value: "luxury", children: "Luxury" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground", children: "Notes" }), _jsx("textarea", { name: "notes", value: form.notes, onChange: handleChange, className: "mt-1 w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground", rows: 4 })] }), _jsx("div", { className: "flex justify-end", children: _jsx(Button, { type: "submit", disabled: isSubmitting, children: isSubmitting ? 'Saving...' : 'Create Trip' }) })] })] }));
};
export default CreateTrip;
