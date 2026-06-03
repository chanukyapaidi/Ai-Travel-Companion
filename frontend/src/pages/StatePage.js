import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Layers, Sparkles } from 'lucide-react';
import { tourismService } from '../services';
export const StatePage = () => {
    const { code } = useParams();
    const navigate = useNavigate();
    const [state, setState] = useState(null);
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        const loadStatePage = async () => {
            if (!code)
                return;
            setLoading(true);
            setError('');
            try {
                const data = await tourismService.getStateByCode(code);
                setState(data.state);
                setDestinations(data.destinations);
            }
            catch (err) {
                setError('Unable to load state information.');
            }
            finally {
                setLoading(false);
            }
        };
        loadStatePage();
    }, [code]);
    if (loading) {
        return _jsx("div", { className: "rounded-3xl border border-border p-8 text-muted-foreground", children: "Loading state page..." });
    }
    if (error || !state) {
        return _jsx("div", { className: "rounded-3xl border border-destructive/20 bg-destructive/10 p-8 text-destructive", children: error || 'State information not found.' });
    }
    return (_jsxs("div", { className: "space-y-8", children: [_jsxs("button", { onClick: () => navigate(-1), className: "inline-flex items-center gap-2 rounded-full border border-input px-4 py-2 text-sm transition hover:border-primary/70", children: [_jsx(ArrowLeft, { className: "h-4 w-4" }), " Back"] }), _jsx("div", { className: "rounded-3xl border border-border bg-card p-6 shadow-sm", children: _jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm uppercase tracking-[0.24em] text-muted-foreground", children: state.type }), _jsx("h1", { className: "mt-2 text-3xl font-semibold", children: state.name }), _jsx("p", { className: "mt-3 max-w-3xl text-muted-foreground", children: state.description })] }), _jsxs("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-1", children: [_jsxs("div", { className: "rounded-3xl border border-border bg-background p-4", children: [_jsx("div", { className: "text-sm text-muted-foreground", children: "Capital" }), _jsx("div", { className: "mt-2 font-semibold", children: state.capital })] }), _jsxs("div", { className: "rounded-3xl border border-border bg-background p-4", children: [_jsx("div", { className: "text-sm text-muted-foreground", children: "State Code" }), _jsx("div", { className: "mt-2 font-semibold", children: state.code })] })] })] }) }), _jsxs("div", { className: "grid gap-6 lg:grid-cols-[1.3fr_0.7fr]", children: [_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "rounded-3xl border border-border bg-card p-6 shadow-sm", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(MapPin, { className: "h-5 w-5 text-primary" }), _jsxs("div", { children: [_jsx("h2", { className: "text-xl font-semibold", children: "Popular destinations" }), _jsxs("p", { className: "text-sm text-muted-foreground", children: ["Top spots to explore in ", state.name, "."] })] })] }), _jsx("div", { className: "mt-4 flex flex-wrap gap-3", children: state.popularDestinations?.map((destination) => (_jsx("span", { className: "rounded-full bg-muted px-4 py-2 text-sm text-muted-foreground", children: destination }, destination))) })] }), _jsxs("div", { className: "rounded-3xl border border-border bg-card p-6 shadow-sm", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Layers, { className: "h-5 w-5 text-primary" }), _jsxs("div", { children: [_jsx("h2", { className: "text-xl font-semibold", children: "Top activities" }), _jsx("p", { className: "text-sm text-muted-foreground", children: "Experiences curated for this state." })] })] }), _jsxs("div", { className: "mt-4 grid gap-3 sm:grid-cols-2", children: [_jsx("span", { className: "rounded-3xl border border-border bg-background px-4 py-3", children: "Cultural tours" }), _jsx("span", { className: "rounded-3xl border border-border bg-background px-4 py-3", children: "Nature escapes" }), _jsx("span", { className: "rounded-3xl border border-border bg-background px-4 py-3", children: "Food trails" }), _jsx("span", { className: "rounded-3xl border border-border bg-background px-4 py-3", children: "Heritage walks" })] })] })] }), _jsxs("div", { className: "rounded-3xl border border-border bg-card p-6 shadow-sm", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Sparkles, { className: "h-5 w-5 text-primary" }), _jsx("h2", { className: "text-xl font-semibold", children: "Plan your visit" })] }), _jsxs("div", { className: "mt-4 space-y-3 text-sm text-muted-foreground", children: [_jsx("p", { children: "Use the Explore page to filter destinations by category and state." }), _jsx("p", { children: "Each listing includes travel tips, budget estimates, and nearby attractions." }), _jsxs("p", { children: ["Popular seasons: ", state.popularDestinations?.slice(0, 3).join(', ')] })] })] })] }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("h2", { className: "text-2xl font-semibold", children: ["Destinations in ", state.name] }), _jsxs("span", { className: "text-sm text-muted-foreground", children: [destinations.length, " places"] })] }), _jsx("div", { className: "grid gap-6 xl:grid-cols-3", children: destinations.map((destination) => (_jsxs("button", { onClick: () => navigate(`/destinations/${destination._id}`), className: "group overflow-hidden rounded-3xl border border-border bg-card text-left transition hover:-translate-y-1 hover:shadow-lg", children: [_jsx("img", { src: destination.images[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', alt: destination.name, className: "h-48 w-full object-cover transition duration-300 group-hover:scale-105" }), _jsxs("div", { className: "p-5", children: [_jsxs("div", { className: "flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground", children: [_jsx(MapPin, { className: "h-4 w-4" }), _jsx("span", { children: destination.category })] }), _jsx("h3", { className: "mt-3 text-xl font-semibold", children: destination.name }), _jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: destination.city }), _jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: destination.tags.slice(0, 3).map((tag) => (_jsx("span", { className: "rounded-full bg-muted px-3 py-1 text-xs uppercase tracking-wide text-muted-foreground", children: tag }, tag))) })] })] }, destination._id))) })] })] }));
};
