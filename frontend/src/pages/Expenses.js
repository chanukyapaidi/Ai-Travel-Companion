import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, } from 'recharts';
import { useTrip } from '../hooks/useTrip';
import { expenseService } from '../services';
import { Button } from '../components/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Input } from '../components/Input';
import { formatCurrency, formatDate } from '../utils/format';
const categoryOptions = [
    'accommodation',
    'food',
    'transport',
    'activities',
    'shopping',
    'other',
];
const chartColors = ['#0ea5e9', '#7c3aed', '#f97316', '#22c55e', '#eab308', '#ec4899'];
const initialExpenseForm = {
    title: '',
    amount: '',
    category: 'other',
    paymentMethod: '',
    date: '',
    description: '',
};
export const Expenses = () => {
    const { trips, fetchTrips } = useTrip();
    const [selectedTripId, setSelectedTripId] = useState('');
    const [expenses, setExpenses] = useState([]);
    const [statistics, setStatistics] = useState({
        total: 0,
        byCategory: {},
        count: 0,
    });
    const [analytics, setAnalytics] = useState(null);
    const [expenseForm, setExpenseForm] = useState(initialExpenseForm);
    const [formErrors, setFormErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    useEffect(() => {
        fetchTrips();
    }, [fetchTrips]);
    useEffect(() => {
        if (trips.length > 0 && !selectedTripId) {
            setSelectedTripId(trips[0]._id);
        }
    }, [trips, selectedTripId]);
    useEffect(() => {
        if (!selectedTripId) {
            return;
        }
        const fetchData = async () => {
            setLoading(true);
            try {
                const expenseResponse = await expenseService.getTripExpenses(selectedTripId);
                const analyticsResponse = await expenseService.getAnalytics(selectedTripId);
                setExpenses(expenseResponse.expenses);
                setStatistics({
                    total: expenseResponse.statistics.total,
                    byCategory: expenseResponse.statistics.byCategory,
                    count: expenseResponse.expenses.length,
                });
                setAnalytics(analyticsResponse);
            }
            catch (error) {
                console.error(error);
            }
            finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [selectedTripId]);
    const handleFormChange = (event) => {
        const { name, value } = event.target;
        setExpenseForm((prev) => ({ ...prev, [name]: value }));
    };
    const validateExpense = () => {
        const errors = {};
        if (!expenseForm.title.trim())
            errors.title = 'Title is required';
        if (!expenseForm.amount || Number(expenseForm.amount) <= 0)
            errors.amount = 'Enter a valid amount';
        if (!expenseForm.paymentMethod.trim())
            errors.paymentMethod = 'Payment method is required';
        if (!expenseForm.date)
            errors.date = 'Date is required';
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };
    const handleExpenseSubmit = async (event) => {
        event.preventDefault();
        if (!selectedTripId || !validateExpense()) {
            return;
        }
        setSaving(true);
        try {
            await expenseService.addExpense(selectedTripId, {
                title: expenseForm.title,
                amount: Number(expenseForm.amount),
                category: expenseForm.category,
                paymentMethod: expenseForm.paymentMethod,
                date: expenseForm.date,
                description: expenseForm.description,
                currency: 'USD',
            });
            setExpenseForm(initialExpenseForm);
            const expenseResponse = await expenseService.getTripExpenses(selectedTripId);
            const analyticsResponse = await expenseService.getAnalytics(selectedTripId);
            setExpenses(expenseResponse.expenses);
            setStatistics({
                total: expenseResponse.statistics.total,
                byCategory: expenseResponse.statistics.byCategory,
                count: expenseResponse.expenses.length,
            });
            setAnalytics(analyticsResponse);
        }
        catch (error) {
            console.error(error);
        }
        finally {
            setSaving(false);
        }
    };
    const categoryData = useMemo(() => analytics
        ? Object.entries(analytics.byCategory).map(([name, value]) => ({ name, value }))
        : [], [analytics]);
    const dateData = useMemo(() => analytics
        ? Object.entries(analytics.byDate).map(([date, amount]) => ({ date, amount }))
        : [], [analytics]);
    return (_jsxs("div", { className: "space-y-8", children: [_jsxs("div", { className: "flex flex-col gap-3 md:flex-row md:items-center md:justify-between", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-3xl font-bold", children: "Expenses" }), _jsx("p", { className: "text-muted-foreground", children: "Track trip spending and review analytics by category and date." })] }), _jsxs("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2", children: [_jsx(Card, { children: _jsxs(CardContent, { children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Tracked expenses" }), _jsx("p", { className: "text-3xl font-bold", children: statistics.count })] }) }), _jsx(Card, { children: _jsxs(CardContent, { children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Total spent" }), _jsx("p", { className: "text-3xl font-bold", children: formatCurrency(statistics.total) })] }) })] })] }), _jsxs("div", { className: "grid gap-6 xl:grid-cols-[1.2fr,0.8fr]", children: [_jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx(CardTitle, { children: "Expense journal" }) }), _jsxs(CardContent, { className: "space-y-4", children: [_jsxs("div", { className: "grid gap-4 md:grid-cols-2", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground mb-2", children: "Trip" }), _jsx("select", { value: selectedTripId, onChange: (event) => setSelectedTripId(event.target.value), className: "w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent", children: trips.map((trip) => (_jsxs("option", { value: trip._id, children: [trip.title, " \u2022 ", trip.destination] }, trip._id))) })] }), _jsxs("div", { className: "rounded-lg border border-border bg-muted p-4", children: [_jsx("p", { className: "text-sm uppercase tracking-wide text-muted-foreground", children: "Budget" }), analytics ? (_jsxs("div", { className: "mt-2 space-y-1", children: [_jsx("p", { className: "text-lg font-semibold", children: formatCurrency(analytics.totalSpent) }), _jsxs("p", { className: "text-sm text-muted-foreground", children: ["Remaining ", formatCurrency(analytics.budgetRemaining)] }), _jsxs("p", { className: "text-sm text-muted-foreground", children: ["Used ", analytics.percentageUsed, "%"] })] })) : (_jsx("p", { className: "text-sm text-muted-foreground", children: "Select a trip to view analytics." }))] })] }), _jsxs("form", { onSubmit: handleExpenseSubmit, className: "grid gap-4 md:grid-cols-2", children: [_jsx(Input, { label: "Expense title", name: "title", value: expenseForm.title, onChange: handleFormChange, error: formErrors.title, placeholder: "Taxi to hotel" }), _jsx(Input, { label: "Amount", name: "amount", type: "number", step: "0.01", value: expenseForm.amount, onChange: handleFormChange, error: formErrors.amount, placeholder: "45.00" }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground mb-2", children: "Category" }), _jsx("select", { name: "category", value: expenseForm.category, onChange: handleFormChange, className: "w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent", children: categoryOptions.map((category) => (_jsx("option", { value: category, children: category.charAt(0).toUpperCase() + category.slice(1) }, category))) })] }), _jsx(Input, { label: "Payment method", name: "paymentMethod", value: expenseForm.paymentMethod, onChange: handleFormChange, error: formErrors.paymentMethod, placeholder: "Credit card" }), _jsx(Input, { label: "Date", name: "date", type: "date", value: expenseForm.date, onChange: handleFormChange, error: formErrors.date }), _jsx(Input, { label: "Description", name: "description", value: expenseForm.description, onChange: handleFormChange, placeholder: "Optional note", className: "md:col-span-2" }), _jsx("div", { className: "md:col-span-2 flex justify-end", children: _jsx(Button, { type: "submit", isLoading: saving, children: "Add expense" }) })] })] })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx(CardTitle, { children: "Analytics" }) }), _jsx(CardContent, { className: "space-y-6", children: analytics ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [_jsxs("div", { className: "rounded-lg border border-border bg-muted p-4", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Daily average" }), _jsx("p", { className: "text-2xl font-bold", children: formatCurrency(Number(analytics.dailyAverage)) })] }), _jsxs("div", { className: "rounded-lg border border-border bg-muted p-4", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Budget used" }), _jsxs("p", { className: "text-2xl font-bold", children: [analytics.percentageUsed, "%"] })] })] }), _jsxs("div", { className: "space-y-4", children: [_jsx("div", { className: "h-64", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(PieChart, { children: [_jsx(Pie, { data: categoryData, dataKey: "value", nameKey: "name", cx: "50%", cy: "50%", innerRadius: 50, outerRadius: 80, paddingAngle: 4, children: categoryData.map((entry, index) => (_jsx(Cell, { fill: chartColors[index % chartColors.length] }, entry.name))) }), _jsx(Tooltip, {})] }) }) }), _jsx("div", { className: "h-56", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(BarChart, { data: dateData, margin: { top: 10, right: 10, left: 0, bottom: 0 }, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3" }), _jsx(XAxis, { dataKey: "date", tick: { fontSize: 12 } }), _jsx(YAxis, {}), _jsx(Tooltip, {}), _jsx(Legend, {}), _jsx(Bar, { dataKey: "amount", fill: "#0ea5e9" })] }) }) })] })] })) : (_jsx("p", { className: "text-sm text-muted-foreground", children: "Select a trip to load analytics and charts." })) })] })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx(CardTitle, { children: "Expense details" }) }), _jsx(CardContent, { children: loading ? (_jsx("p", { className: "text-muted-foreground", children: "Loading expense details..." })) : expenses.length === 0 ? (_jsx("p", { className: "text-muted-foreground", children: "No expenses recorded yet for this trip." })) : (_jsx("div", { className: "space-y-3", children: expenses.map((expense) => (_jsxs("div", { className: "rounded-lg border border-border p-4", children: [_jsxs("div", { className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "font-semibold", children: expense.title }), _jsxs("p", { className: "text-sm text-muted-foreground", children: [expense.category, " \u2022 ", expense.paymentMethod] })] }), _jsx("p", { className: "font-semibold", children: formatCurrency(expense.amount, expense.currency) })] }), _jsx("p", { className: "text-sm text-muted-foreground mt-2", children: expense.description || 'No description provided.' }), _jsx("p", { className: "text-xs text-muted-foreground mt-1", children: formatDate(expense.date) })] }, expense._id))) })) })] })] }));
};
