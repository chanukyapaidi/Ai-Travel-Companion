import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Wallet, Sparkles, Sun, CloudRain, ShieldAlert, Navigation, Trash2, ArrowLeft, RefreshCw, Plane, Compass, ListTodo, FileText, DollarSign, TrendingUp, } from 'lucide-react';
import { useTrip } from '../hooks/useTrip';
import { tripService, expenseService, aiService } from '../services';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import toast from 'react-hot-toast';
import { formatCurrency, formatDate } from '../utils/format';
export const TripDetails = () => {
    const { tripId } = useParams();
    const navigate = useNavigate();
    const { deleteTrip, generateItinerary } = useTrip();
    const [trip, setTrip] = useState(null);
    const [activeTab, setActiveTab] = useState('itinerary');
    const [loading, setLoading] = useState(true);
    const [generatingItinerary, setGeneratingItinerary] = useState(false);
    // Expense states
    const [expenses, setExpenses] = useState([]);
    const [loadingExpenses, setLoadingExpenses] = useState(false);
    const [savingExpense, setSavingExpense] = useState(false);
    const [expenseForm, setExpenseForm] = useState({
        title: '',
        amount: '',
        category: 'food',
        paymentMethod: 'Cash',
        date: '',
        description: '',
    });
    // AI Tools states
    const [loadingPacking, setLoadingPacking] = useState(false);
    const [packingList, setPackingList] = useState([]);
    const [loadingVisa, setLoadingVisa] = useState(false);
    const [visaAdvice, setVisaAdvice] = useState('');
    const [nationality, setNationality] = useState('Indian');
    // Fetch Trip Details
    const fetchTripDetails = async () => {
        if (!tripId)
            return;
        setLoading(true);
        try {
            const data = await tripService.getTripById(tripId);
            setTrip(data);
            // Set default date for expense form
            if (data.startDate) {
                setExpenseForm((prev) => ({ ...prev, date: new Date(data.startDate).toISOString().split('T')[0] }));
            }
        }
        catch (err) {
            toast.error('Failed to load trip details');
            navigate('/dashboard');
        }
        finally {
            setLoading(false);
        }
    };
    const fetchExpenses = async () => {
        if (!tripId)
            return;
        setLoadingExpenses(true);
        try {
            const res = await expenseService.getTripExpenses(tripId);
            setExpenses(res.expenses);
            if (trip) {
                setTrip({
                    ...trip,
                    budget: {
                        ...trip.budget,
                        spent: res.statistics.total,
                    },
                });
            }
        }
        catch (err) {
            console.error(err);
        }
        finally {
            setLoadingExpenses(false);
        }
    };
    useEffect(() => {
        fetchTripDetails();
    }, [tripId]);
    useEffect(() => {
        if (trip) {
            fetchExpenses();
        }
    }, [tripId, trip?.budget?.spent]);
    // Actions
    const handleGenerateAI = async () => {
        if (!tripId)
            return;
        setGeneratingItinerary(true);
        const id = toast.loading('Consulting Travel AI to generate your plan...');
        try {
            const updated = await generateItinerary(tripId);
            if (updated) {
                setTrip(updated);
                toast.success('AI Itinerary created!', { id });
            }
            else {
                toast.error('Failed to create itinerary.', { id });
            }
        }
        catch (err) {
            toast.error('Failed to communicate with AI planner.', { id });
        }
        finally {
            setGeneratingItinerary(false);
        }
    };
    const handleAddExpense = async (e) => {
        e.preventDefault();
        if (!tripId || !expenseForm.title.trim() || !expenseForm.amount)
            return;
        setSavingExpense(true);
        try {
            await expenseService.addExpense(tripId, {
                title: expenseForm.title,
                amount: Number(expenseForm.amount),
                category: expenseForm.category,
                paymentMethod: expenseForm.paymentMethod,
                date: expenseForm.date,
                description: expenseForm.description,
                currency: trip?.budget?.currency || 'USD',
            });
            toast.success('Expense recorded successfully!');
            setExpenseForm({
                ...expenseForm,
                title: '',
                amount: '',
                description: '',
            });
            fetchExpenses();
        }
        catch (err) {
            toast.error('Failed to add expense');
        }
        finally {
            setSavingExpense(false);
        }
    };
    const handleDeleteExpense = async (expenseId) => {
        try {
            await expenseService.deleteExpense(expenseId);
            toast.success('Expense removed');
            fetchExpenses();
        }
        catch (err) {
            toast.error('Failed to delete expense');
        }
    };
    // AI Tools: Packing List
    const fetchPackingList = async () => {
        if (!trip)
            return;
        setLoadingPacking(true);
        try {
            const res = await aiService.generatePackingList({
                destination: trip.destination,
                days: trip.days,
                season: 'summer',
            });
            // Initialize checkboxes
            const list = res.map((cat) => ({
                ...cat,
                checked: {},
            }));
            setPackingList(list);
            toast.success('Custom packing list compiled!');
        }
        catch (err) {
            toast.error('Failed to compile packing list');
        }
        finally {
            setLoadingPacking(false);
        }
    };
    const togglePackingItem = (catIndex, item) => {
        setPackingList((prev) => prev.map((cat, i) => {
            if (i !== catIndex)
                return cat;
            return {
                ...cat,
                checked: {
                    ...cat.checked,
                    [item]: !cat.checked?.[item],
                },
            };
        }));
    };
    // AI Tools: Visa Advice
    const fetchVisaAdvice = async () => {
        if (!trip)
            return;
        setLoadingVisa(true);
        try {
            const res = await aiService.getVisaAdvice({
                nationality,
                destination: trip.destination,
            });
            setVisaAdvice(res);
            toast.success('Visa requirements verified!');
        }
        catch (err) {
            toast.error('Failed to load visa guidelines');
        }
        finally {
            setLoadingVisa(false);
        }
    };
    // Memoized stats
    const budgetSpentPercent = useMemo(() => {
        if (!trip)
            return 0;
        const spent = trip.budget?.spent || 0;
        const total = trip.budget?.total || 1;
        return Math.min(Math.round((spent / total) * 100), 100);
    }, [trip]);
    if (loading) {
        return (_jsxs("div", { className: "flex flex-col items-center justify-center min-h-[60vh] space-y-4", children: [_jsx(RefreshCw, { className: "w-10 h-10 animate-spin text-primary" }), _jsx("p", { className: "text-muted-foreground animate-pulse", children: "Loading your custom travel plan..." })] }));
    }
    if (!trip)
        return null;
    return (_jsxs("div", { className: "space-y-8 pb-16", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs(Button, { variant: "outline", size: "sm", className: "gap-1.5", onClick: () => navigate('/trips'), children: [_jsx(ArrowLeft, { className: "w-4 h-4" }), " Back to Trips"] }), _jsxs(Button, { variant: "destructive", size: "sm", className: "gap-1.5", onClick: async () => {
                            if (window.confirm('Are you sure you want to delete this trip and its logged expenses?')) {
                                await deleteTrip(trip._id);
                                navigate('/trips');
                            }
                        }, children: [_jsx(Trash2, { className: "w-4 h-4" }), " Remove Trip"] })] }), _jsxs(motion.div, { initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 }, className: "rounded-2xl border-2 border-border bg-card p-6 md:p-8 relative overflow-hidden backdrop-blur-lg bg-opacity-80 shadow-xl", children: [_jsx("div", { className: "absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r from-primary via-accent to-purple-500" }), _jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-6", children: [_jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex items-center gap-2 text-primary font-bold tracking-wide text-sm uppercase", children: [_jsx(Plane, { className: "w-4 h-4" }), trip.travelStyle, " Style \u2022 ", trip.days, " Days Plan"] }), _jsx("h1", { className: "text-3xl md:text-4xl font-extrabold", children: trip.title }), _jsxs("p", { className: "text-muted-foreground flex items-center gap-1.5", children: [_jsx(MapPin, { className: "w-4.5 h-4.5 text-accent" }), trip.destination] }), _jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [_jsx(Calendar, { className: "w-4 h-4" }), formatDate(trip.startDate), " \u2014 ", formatDate(trip.endDate)] })] }), _jsxs("div", { className: "rounded-xl border border-border bg-muted/50 p-5 min-w-[260px] space-y-3", children: [_jsxs("div", { className: "flex items-center justify-between text-sm", children: [_jsx("span", { className: "font-semibold text-muted-foreground", children: "Trip Budget Tracker" }), _jsxs("span", { className: "font-extrabold text-primary", children: [budgetSpentPercent, "%"] })] }), _jsx("div", { className: "w-full h-3 rounded-full bg-border overflow-hidden", children: _jsx("div", { className: `h-full rounded-full transition-all duration-500 ${budgetSpentPercent > 90 ? 'bg-red-500' : budgetSpentPercent > 60 ? 'bg-yellow-500' : 'bg-green-500'}`, style: { width: `${budgetSpentPercent}%` } }) }), _jsxs("div", { className: "flex items-center justify-between text-xs pt-1.5 font-bold", children: [_jsxs("span", { children: ["Spent: ", formatCurrency(trip.budget?.spent || 0, trip.budget?.currency)] }), _jsxs("span", { children: ["Total: ", formatCurrency(trip.budget?.total, trip.budget?.currency)] })] })] })] })] }), _jsx("div", { className: "flex flex-wrap gap-2 border-b-2 border-border pb-2 overflow-x-auto", children: ['itinerary', 'budget', 'ai-tools', 'map', 'weather'].map((tab) => (_jsx("button", { onClick: () => setActiveTab(tab), className: `px-5 py-2.5 rounded-lg text-sm font-semibold transition-all capitalize ${activeTab === tab
                        ? 'bg-primary text-primary-foreground shadow-md'
                        : 'hover:bg-accent/15 text-muted-foreground hover:text-foreground'}`, children: tab === 'ai-tools' ? '✨ AI Extras' : tab }, tab))) }), _jsx("div", { className: "mt-6", children: _jsxs(AnimatePresence, { mode: "wait", children: [activeTab === 'itinerary' && (_jsx(motion.div, { initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -15 }, className: "space-y-6", children: generatingItinerary ? (_jsxs("div", { className: "rounded-2xl border-2 border-dashed border-primary/20 bg-primary/5 p-12 text-center space-y-6 max-w-xl mx-auto", children: [_jsx(Sparkles, { className: "w-12 h-12 text-primary animate-bounce mx-auto" }), _jsx("h3", { className: "text-xl font-bold", children: "Drafting AI Travel Itinerary" }), _jsx("p", { className: "text-muted-foreground text-sm max-w-sm mx-auto leading-relaxed", children: "Our AI Travel Companion is building a customized schedule containing day-by-day sightseeing routes, popular hotels, transport tips, and dining spots!" }), _jsxs("div", { className: "flex justify-center gap-1.5", children: [_jsx("span", { className: "w-3 h-3 bg-primary rounded-full animate-ping" }), _jsx("span", { className: "w-3 h-3 bg-primary rounded-full animate-ping delay-150" }), _jsx("span", { className: "w-3 h-3 bg-primary rounded-full animate-ping delay-300" })] })] })) : !trip.aiGenerated || !trip.itinerary || trip.itinerary.length === 0 ? (_jsxs("div", { className: "rounded-2xl border border-border bg-card p-10 text-center space-y-6 max-w-xl mx-auto shadow-md", children: [_jsx(Compass, { className: "w-16 h-16 text-primary mx-auto opacity-80" }), _jsx("h3", { className: "text-2xl font-bold", children: "Uncharted Itinerary" }), _jsx("p", { className: "text-muted-foreground text-sm max-w-md mx-auto leading-relaxed", children: "This trip currently does not have an AI-designed itinerary. Let our system design the perfect day-by-day schedule matching your interests, travel style, and budget!" }), _jsxs(Button, { size: "lg", onClick: handleGenerateAI, className: "gap-2 w-full sm:w-auto", children: [_jsx(Sparkles, { className: "w-5 h-5 text-white" }), "Generate AI Travel Plan"] })] })) : (_jsxs("div", { className: "space-y-8", children: [_jsxs("div", { className: "flex items-center justify-between border-b border-border pb-3", children: [_jsxs("h2", { className: "text-2xl font-bold flex items-center gap-2", children: [_jsx(ListTodo, { className: "w-6 h-6 text-primary" }), "Day-by-Day Detailed Plan"] }), _jsxs(Button, { variant: "outline", size: "sm", onClick: handleGenerateAI, className: "gap-1 text-xs", children: [_jsx(RefreshCw, { className: "w-3.5 h-3.5" }), " Regenerate Plan"] })] }), _jsx("div", { className: "relative border-l-2 border-primary/30 pl-6 ml-4 space-y-12", children: trip.itinerary.map((day, index) => (_jsxs(motion.div, { initial: { opacity: 0, x: -10 }, animate: { opacity: 1, x: 0 }, transition: { delay: index * 0.1 }, className: "relative", children: [_jsx("div", { className: "absolute -left-[35px] top-0.5 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shadow-md border-2 border-background", children: day.day }), _jsxs(Card, { className: "hover:shadow-md transition-shadow", children: [_jsxs(CardHeader, { className: "pb-4", children: [_jsx(CardTitle, { className: "text-lg md:text-xl font-bold text-foreground", children: day.title }), day.description && (_jsx(CardDescription, { className: "text-sm", children: day.description }))] }), _jsxs(CardContent, { className: "space-y-6", children: [_jsxs("div", { className: "space-y-4", children: [_jsx("p", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Activities Schedule" }), _jsx("div", { className: "space-y-3", children: day.activities.map((act, actIdx) => (_jsxs("div", { className: "flex gap-4 p-3 rounded-lg border border-border/50 bg-muted/20", children: [_jsx("div", { className: "text-xs font-extrabold text-primary shrink-0 pt-0.5", children: act.time }), _jsxs("div", { className: "space-y-1", children: [_jsx("p", { className: "text-sm font-semibold text-foreground", children: act.activity }), act.location && (_jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [_jsx(MapPin, { className: "w-3 h-3 text-accent" }), " ", act.location] })), act.notes && _jsxs("p", { className: "text-xs italic text-muted-foreground/80 mt-1", children: ["Note: ", act.notes] }), act.cost > 0 && _jsxs("span", { className: "inline-block text-xs font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary mt-1", children: ["Est. cost: ", formatCurrency(act.cost)] })] })] }, actIdx))) })] }), day.meals && day.meals.length > 0 && (_jsxs("div", { className: "space-y-3 border-t border-border pt-4", children: [_jsx("p", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Meals & Dining" }), _jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: day.meals.map((meal, mealIdx) => (_jsxs("div", { className: "p-3 rounded-lg border border-border/50 bg-card flex flex-col justify-between space-y-2", children: [_jsxs("div", { children: [_jsx("span", { className: "text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-accent/10 text-accent", children: meal.type }), _jsx("p", { className: "text-xs font-bold text-foreground mt-2", children: meal.restaurant }), _jsx("p", { className: "text-[11px] text-muted-foreground", children: meal.cuisine })] }), _jsxs("p", { className: "text-xs font-extrabold text-muted-foreground", children: ["Cost: ~", formatCurrency(meal.estimatedCost)] })] }, mealIdx))) })] })), day.accommodation && (_jsxs("div", { className: "space-y-3 border-t border-border pt-4", children: [_jsx("p", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Accommodation" }), _jsxs("div", { className: "p-4 rounded-xl border-2 border-border/50 bg-muted/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4", children: [_jsxs("div", { className: "space-y-1", children: [_jsx("h4", { className: "text-sm font-bold text-foreground", children: day.accommodation.name }), _jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [_jsx(MapPin, { className: "w-3.5 h-3.5 text-red-500" }), " ", day.accommodation.address] }), day.accommodation.amenities && (_jsx("div", { className: "flex flex-wrap gap-1 pt-1.5", children: day.accommodation.amenities.map((am) => (_jsx("span", { className: "text-[9px] font-bold px-1.5 py-0.5 rounded bg-muted border border-border text-muted-foreground", children: am }, am))) }))] }), _jsxs("div", { className: "text-right shrink-0", children: [_jsxs("p", { className: "text-sm font-bold", children: [formatCurrency(day.accommodation.costPerNight), " ", _jsx("span", { className: "text-[10px] font-medium text-muted-foreground", children: "/ night" })] }), _jsxs("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: ["Check-in: ", day.accommodation.checkInTime || '02:00 PM'] })] })] })] }))] })] })] }, day.day))) })] })) }, "itinerary")), activeTab === 'budget' && (_jsxs(motion.div, { initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -15 }, className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [_jsx("div", { className: "lg:col-span-1", children: _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(Wallet, { className: "w-5 h-5 text-primary" }), " Log Expense"] }) }), _jsx(CardContent, { children: _jsxs("form", { onSubmit: handleAddExpense, className: "space-y-4", children: [_jsx(Input, { label: "Expense Title", name: "title", value: expenseForm.title, onChange: (e) => setExpenseForm({ ...expenseForm, title: e.target.value }), placeholder: "Taxi ride to beach", required: true }), _jsx(Input, { label: "Amount", type: "number", name: "amount", step: "0.01", value: expenseForm.amount, onChange: (e) => setExpenseForm({ ...expenseForm, amount: e.target.value }), placeholder: "25.00", required: true }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground mb-1.5", children: "Category" }), _jsxs("select", { value: expenseForm.category, onChange: (e) => setExpenseForm({ ...expenseForm, category: e.target.value }), className: "w-full rounded-lg border-2 border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent", children: [_jsx("option", { value: "food", children: "Food & Dining" }), _jsx("option", { value: "transport", children: "Transport" }), _jsx("option", { value: "accommodation", children: "Accommodation" }), _jsx("option", { value: "activities", children: "Activities" }), _jsx("option", { value: "shopping", children: "Shopping" }), _jsx("option", { value: "other", children: "Other" })] })] }), _jsx(Input, { label: "Date", type: "date", name: "date", value: expenseForm.date, onChange: (e) => setExpenseForm({ ...expenseForm, date: e.target.value }), required: true }), _jsx(Input, { label: "Note (Optional)", name: "description", value: expenseForm.description, onChange: (e) => setExpenseForm({ ...expenseForm, description: e.target.value }), placeholder: "Splitted with friends" }), _jsx(Button, { type: "submit", className: "w-full", isLoading: savingExpense, children: "Add Expense" })] }) })] }) }), _jsx("div", { className: "lg:col-span-2 space-y-4", children: _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(DollarSign, { className: "w-5 h-5 text-accent" }), " Expense Log Journal"] }) }), _jsx(CardContent, { className: "space-y-4", children: loadingExpenses ? (_jsx("p", { className: "text-sm text-muted-foreground animate-pulse", children: "Loading expense logs..." })) : expenses.length === 0 ? (_jsxs("div", { className: "text-center py-10 space-y-3", children: [_jsx(TrendingUp, { className: "w-12 h-12 text-muted-foreground mx-auto opacity-50" }), _jsx("p", { className: "text-muted-foreground text-sm", children: "No expenses recorded yet. Fill the form to log your first expenditure!" })] })) : (_jsx("div", { className: "space-y-3 max-h-[500px] overflow-y-auto pr-2", children: expenses.map((exp) => (_jsxs("div", { className: "flex justify-between items-center p-3 rounded-lg border border-border bg-card hover:bg-muted/10 transition-colors", children: [_jsxs("div", { className: "space-y-0.5", children: [_jsx("p", { className: "font-semibold text-sm", children: exp.title }), _jsxs("p", { className: "text-[11px] text-muted-foreground capitalize", children: [exp.category, " \u2022 ", exp.paymentMethod, " \u2022 ", formatDate(exp.date)] }), exp.description && _jsx("p", { className: "text-xs italic text-muted-foreground/80", children: exp.description })] }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsxs("span", { className: "font-extrabold text-sm text-foreground", children: ["- ", formatCurrency(exp.amount, exp.currency)] }), _jsx("button", { onClick: () => handleDeleteExpense(exp._id), className: "text-muted-foreground hover:text-red-500 transition-colors p-1", children: _jsx(Trash2, { className: "w-4 h-4" }) })] })] }, exp._id))) })) })] }) })] }, "budget")), activeTab === 'ai-tools' && (_jsxs(motion.div, { initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -15 }, className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs(Card, { children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(ListTodo, { className: "w-5 h-5 text-primary" }), " Custom AI Packing Checklist"] }) }), _jsxs(CardContent, { className: "space-y-4", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Generate an optimized category-wise packing checklist tailored to your days and climate." }), packingList.length === 0 ? (_jsxs(Button, { onClick: fetchPackingList, isLoading: loadingPacking, className: "w-full gap-2", children: [_jsx(Sparkles, { className: "w-4 h-4" }), " Compile Packing List"] })) : (_jsx("div", { className: "space-y-4 max-h-[400px] overflow-y-auto pr-1", children: packingList.map((cat, catIdx) => (_jsxs("div", { className: "space-y-2 border-b border-border/50 pb-3 last:border-0 last:pb-0", children: [_jsx("p", { className: "text-xs font-extrabold uppercase tracking-wider text-primary", children: cat.category }), _jsx("div", { className: "space-y-1.5", children: cat.items.map((item, itemIdx) => (_jsxs("label", { className: "flex items-center gap-2.5 text-sm cursor-pointer p-1.5 hover:bg-muted/30 rounded", children: [_jsx("input", { type: "checkbox", checked: cat.checked?.[item] || false, onChange: () => togglePackingItem(catIdx, item), className: "w-4 h-4 rounded border-2 border-primary text-primary focus:ring-primary focus:ring-opacity-20 cursor-pointer" }), _jsx("span", { className: cat.checked?.[item] ? 'line-through text-muted-foreground' : '', children: item })] }, itemIdx))) })] }, catIdx))) }))] })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(FileText, { className: "w-5 h-5 text-accent" }), " AI Visa Requirements & Tips"] }) }), _jsxs(CardContent, { className: "space-y-4", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Get accurate visa guidelines, mandatory documents, processing fees, and validity checks." }), visaAdvice ? (_jsxs("div", { className: "space-y-4", children: [_jsx("div", { className: "p-4 rounded-xl border border-border bg-muted/20 text-sm whitespace-pre-wrap leading-relaxed max-h-[350px] overflow-y-auto", children: visaAdvice }), _jsx(Button, { variant: "outline", onClick: () => setVisaAdvice(''), className: "w-full", children: "Refresh Advice" })] })) : (_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "space-y-1.5", children: [_jsx("label", { className: "block text-xs font-semibold uppercase text-muted-foreground", children: "Select Your Nationality" }), _jsxs("select", { value: nationality, onChange: (e) => setNationality(e.target.value), className: "w-full rounded-lg border-2 border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent", children: [_jsx("option", { value: "Indian", children: "Indian Passport" }), _jsx("option", { value: "American", children: "United States Passport" }), _jsx("option", { value: "British", children: "British Passport" }), _jsx("option", { value: "Canadian", children: "Canadian Passport" }), _jsx("option", { value: "Australian", children: "Australian Passport" })] })] }), _jsxs(Button, { onClick: fetchVisaAdvice, isLoading: loadingVisa, className: "w-full gap-2", children: [_jsx(Sparkles, { className: "w-4 h-4" }), " Check Visa Requirements"] })] }))] })] })] }, "ai-tools")), activeTab === 'map' && (_jsx(motion.div, { initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -15 }, className: "space-y-6", children: _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(Navigation, { className: "w-5 h-5 text-primary" }), " Interactive Maps & Route Navigation"] }) }), _jsxs(CardContent, { className: "space-y-4", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Visualizing travel route pins, attractions, accommodations, and transit distances dynamically." }), _jsxs("div", { className: "relative w-full h-[380px] rounded-xl overflow-hidden border-2 border-border bg-slate-900 flex items-center justify-center p-6 text-center", children: [_jsx("div", { className: "absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" }), _jsx("svg", { className: "absolute w-full h-full stroke-primary stroke-[3] fill-none opacity-40 animate-pulse pointer-events-none", children: _jsx("path", { d: "M 120 180 Q 250 80 380 200 T 640 180" }) }), _jsxs("div", { className: "relative space-y-4 max-w-sm", children: [_jsx(MapPin, { className: "w-12 h-12 text-primary mx-auto animate-bounce" }), _jsxs("h4", { className: "text-lg font-bold text-white", children: ["Route Layout: ", trip.destination] }), _jsx("p", { className: "text-xs text-slate-300", children: "Visualizing paths between local hotels, best shacks, and nightlife clubs. Since Google Maps API key is fully modular, you can load real-time coordinates." }), _jsxs("div", { className: "flex flex-wrap justify-center gap-2 pt-2", children: [_jsx("span", { className: "text-[10px] font-bold px-2 py-1 rounded bg-slate-800 text-slate-200 border border-slate-700", children: "Hotel Resort \u2794 0.0 km" }), _jsx("span", { className: "text-[10px] font-bold px-2 py-1 rounded bg-slate-800 text-slate-200 border border-slate-700", children: "Beach Sightseeing \u2794 2.4 km" }), _jsx("span", { className: "text-[10px] font-bold px-2 py-1 rounded bg-slate-800 text-slate-200 border border-slate-700", children: "Sunset Dinner \u2794 4.8 km" })] })] })] })] })] }) }, "map")), activeTab === 'weather' && (_jsxs(motion.div, { initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -15 }, className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [_jsxs(Card, { className: "md:col-span-1 bg-gradient-to-br from-primary/10 via-background to-background border-2 border-border/80", children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "text-lg flex items-center gap-2", children: [_jsx(Sun, { className: "w-5 h-5 text-yellow-500" }), " Current Conditions"] }) }), _jsxs(CardContent, { className: "space-y-6 py-4 text-center md:text-left", children: [_jsxs("div", { className: "space-y-1", children: [_jsx("p", { className: "text-6xl font-black text-foreground", children: "31\u00B0C" }), _jsx("p", { className: "text-sm font-extrabold text-primary", children: "Sunny & Humid" })] }), _jsxs("div", { className: "border-t border-border pt-4 text-xs space-y-2 font-semibold", children: [_jsxs("p", { className: "text-muted-foreground flex justify-between", children: [_jsx("span", { children: "Humidity" }), " ", _jsx("span", { className: "text-foreground", children: "68%" })] }), _jsxs("p", { className: "text-muted-foreground flex justify-between", children: [_jsx("span", { children: "Wind speed" }), " ", _jsx("span", { className: "text-foreground", children: "12 km/h" })] }), _jsxs("p", { className: "text-muted-foreground flex justify-between", children: [_jsx("span", { children: "Precipitation" }), " ", _jsx("span", { className: "text-foreground", children: "10%" })] })] })] })] }), _jsxs(Card, { className: "md:col-span-2", children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "text-lg flex items-center gap-2", children: [_jsx(CloudRain, { className: "w-5 h-5 text-accent" }), " Travel Weather Forecast & Recommendations"] }) }), _jsxs(CardContent, { className: "space-y-6", children: [_jsxs("div", { className: "p-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5 flex gap-3", children: [_jsx(ShieldAlert, { className: "w-6 h-6 text-yellow-500 shrink-0 mt-0.5" }), _jsxs("div", { children: [_jsx("h4", { className: "text-sm font-bold text-yellow-600", children: "Best Travel Season Warning" }), _jsxs("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: ["Currently ideal tropical climate for beach strolls and heritage sightseeing in ", trip.destination, ". Ensure to carry UV sunscreen protective gear!"] })] })] }), _jsxs("div", { className: "space-y-3 pt-2", children: [_jsx("p", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "5-Day Temperature Outlook" }), _jsx("div", { className: "grid grid-cols-5 gap-2", children: [
                                                                { day: 'Mon', temp: '32°C', icon: Sun },
                                                                { day: 'Tue', temp: '31°C', icon: Sun },
                                                                { day: 'Wed', temp: '29°C', icon: CloudRain },
                                                                { day: 'Thu', temp: '30°C', icon: Sun },
                                                                { day: 'Fri', temp: '31°C', icon: Sun },
                                                            ].map((item, idx) => {
                                                                const Icon = item.icon;
                                                                return (_jsxs("div", { className: "p-3 rounded-lg border border-border/80 bg-muted/20 text-center space-y-1", children: [_jsx("span", { className: "text-xs text-muted-foreground font-bold", children: item.day }), _jsx(Icon, { className: "w-5 h-5 mx-auto text-primary" }), _jsx("p", { className: "text-xs font-extrabold text-foreground", children: item.temp })] }, idx));
                                                            }) })] })] })] })] }, "weather"))] }) })] }));
};
export default TripDetails;
