import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Sparkles, Compass, Globe, Mountain, Sunset, Leaf } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/Card';
import { Input } from '../components/Input';
import { tourismService } from '../services';
const categories = [
    { label: 'Beaches', value: 'beach', icon: Globe },
    { label: 'Hill Stations', value: 'hill station', icon: Mountain },
    { label: 'Wildlife', value: 'wildlife', icon: Leaf },
    { label: 'Adventure', value: 'adventure', icon: Compass },
    { label: 'Heritage', value: 'heritage', icon: Sunset },
    { label: 'Culture', value: 'culture', icon: Globe },
    { label: 'Spiritual', value: 'spiritual', icon: Leaf },
];
const smartSearches = ['beaches in india', 'hill stations', 'honeymoon destinations', 'adventure trips', 'wildlife destinations'];
export const Explore = () => {
    const navigate = useNavigate();
    const [states, setStates] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedState, setSelectedState] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const fetchStates = async () => {
        try {
            const data = await tourismService.getStates();
            setStates(data);
        }
        catch (err) {
            setError('Unable to load states.');
        }
    };
    const fetchDestinations = async () => {
        setLoading(true);
        setError('');
        try {
            if (search || selectedState || selectedCategory) {
                const results = await tourismService.searchDestinations(search, selectedState, selectedCategory);
                setDestinations(results);
            }
            else {
                const results = await tourismService.getDestinations();
                setDestinations(results);
            }
        }
        catch (err) {
            setError('Unable to load destinations.');
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchStates();
        fetchDestinations();
    }, []);
    useEffect(() => {
        fetchDestinations();
    }, [search, selectedState, selectedCategory]);
    const displayedDestinations = useMemo(() => {
        if (selectedState || selectedCategory || search) {
            return destinations;
        }
        return destinations.slice(0, 12);
    }, [destinations, selectedState, selectedCategory, search]);
    return (_jsxs("div", { className: "space-y-8", children: [_jsxs("div", { className: "grid gap-6 lg:grid-cols-[1.4fr_0.6fr]", children: [_jsxs(Card, { className: "space-y-6", children: [_jsxs(CardHeader, { children: [_jsx(CardTitle, { children: "Discover India Tourism" }), _jsx(CardDescription, { children: "Search by state, category, or travel style and explore top Indian destinations." })] }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center gap-3 rounded-full border border-input bg-background px-4 py-3 shadow-sm", children: [_jsx(Search, { className: "w-5 h-5 text-muted-foreground" }), _jsx(Input, { value: search, onChange: (event) => setSearch(event.target.value), placeholder: "Search destinations, states, beaches...", className: "border-0 p-0 focus:ring-0" })] }), _jsx("div", { className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3", children: smartSearches.map((term) => (_jsxs("button", { onClick: () => {
                                                setSearch(term);
                                                setSelectedState('');
                                                setSelectedCategory('');
                                            }, className: "rounded-2xl border border-input px-4 py-3 text-left transition hover:border-primary/70 hover:bg-primary/5", children: [_jsx("div", { className: "text-xs uppercase tracking-[0.2em] text-muted-foreground", children: "Smart Search" }), _jsx("div", { className: "mt-1 font-medium", children: term })] }, term))) })] }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("h2", { className: "text-lg font-semibold", children: "Browse by category" }), _jsx("span", { className: "text-sm text-muted-foreground", children: "Tap a tag" })] }), _jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: categories.map((category) => {
                                            const Icon = category.icon;
                                            const active = selectedCategory === category.value;
                                            return (_jsxs("button", { onClick: () => setSelectedCategory(active ? '' : category.value), className: `flex items-center gap-3 rounded-2xl border px-4 py-4 text-left transition ${active ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/70'}`, children: [_jsx("span", { className: "rounded-full bg-primary/10 p-2 text-primary", children: _jsx(Icon, { className: "h-4 w-4" }) }), _jsxs("div", { children: [_jsx("div", { className: "font-medium", children: category.label }), _jsx("div", { className: "text-sm text-muted-foreground", children: category.value })] })] }, category.value));
                                        }) })] })] }), _jsxs(Card, { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "rounded-full bg-primary/10 p-3 text-primary", children: _jsx(MapPin, { className: "w-5 h-5" }) }), _jsxs("div", { children: [_jsx("h2", { className: "text-lg font-semibold", children: "Browse by state" }), _jsx("p", { className: "text-sm text-muted-foreground", children: "Explore a state page or filter destinations by state." })] })] }), _jsx("div", { className: "grid gap-2", children: states.slice(0, 12).map((state) => (_jsx("button", { onClick: () => {
                                        setSelectedState(state.name);
                                        setSearch('');
                                        setSelectedCategory('');
                                    }, className: `rounded-2xl border px-4 py-3 text-left transition ${selectedState === state.name ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/70'}`, children: _jsxs("div", { className: "flex items-center justify-between gap-2", children: [_jsxs("div", { children: [_jsx("div", { className: "font-medium", children: state.name }), _jsx("div", { className: "text-sm text-muted-foreground", children: state.type })] }), _jsx("div", { className: "text-xs uppercase tracking-[0.2em] text-muted-foreground", children: state.code })] }) }, state.code))) }), _jsx("button", { onClick: () => navigate(`/states/${states[0]?.code || 'DL'}`), className: "w-full rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary/90", children: "View featured state" })] })] }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-semibold", children: "Destinations" }), _jsx("p", { className: "text-sm text-muted-foreground", children: "Showing top picks from India tourism." })] }), _jsxs("span", { className: "text-sm text-muted-foreground", children: [displayedDestinations.length, " results"] })] }), error ? (_jsx("div", { className: "rounded-2xl border border-destructive/20 bg-destructive/10 p-6 text-destructive", children: error })) : null, loading ? (_jsx("div", { className: "rounded-2xl border border-border p-6 text-muted-foreground", children: "Loading destinations\u2026" })) : (_jsx("div", { className: "grid gap-6 xl:grid-cols-3", children: displayedDestinations.map((destination) => (_jsxs(Card, { className: "cursor-pointer hover:-translate-y-1 hover:shadow-lg transition", onClick: () => navigate(`/destinations/${destination._id}`), children: [_jsx("div", { className: "relative overflow-hidden rounded-3xl bg-muted", children: _jsx("img", { src: destination.images[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', alt: destination.name, className: "h-48 w-full object-cover transition duration-300 hover:scale-105" }) }), _jsxs(CardContent, { className: "space-y-4 pt-4", children: [_jsxs("div", { className: "flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground", children: [_jsx(Sparkles, { className: "h-4 w-4" }), _jsx("span", { children: destination.category })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-xl font-semibold", children: destination.name }), _jsxs("p", { className: "text-sm text-muted-foreground", children: [destination.city, ", ", destination.state] })] }), _jsx("p", { className: "line-clamp-3 text-sm text-muted-foreground", children: destination.description }), _jsx("div", { className: "flex flex-wrap gap-2", children: destination.tags.slice(0, 3).map((tag) => (_jsx("span", { className: "rounded-full bg-muted px-3 py-1 text-xs uppercase tracking-wide text-muted-foreground", children: tag }, tag))) })] })] }, destination._id))) }))] })] }));
};
