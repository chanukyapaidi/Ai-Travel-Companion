import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Compass, Heart } from 'lucide-react';
import { tourismService } from '../services';
export const DestinationDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [destination, setDestination] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        const loadDestination = async () => {
            if (!id)
                return;
            setLoading(true);
            setError('');
            try {
                const data = await tourismService.getDestinationById(id);
                setDestination(data);
            }
            catch (err) {
                setError('Unable to load destination details.');
            }
            finally {
                setLoading(false);
            }
        };
        loadDestination();
    }, [id]);
    if (loading) {
        return _jsx("div", { className: "rounded-3xl border border-border p-8 text-muted-foreground", children: "Loading destination..." });
    }
    if (error || !destination) {
        return _jsx("div", { className: "rounded-3xl border border-destructive/20 bg-destructive/10 p-8 text-destructive", children: error || 'Destination not found.' });
    }
    const mapSrc = destination.latitude && destination.longitude
        ? `https://www.google.com/maps?q=${destination.latitude},${destination.longitude}&z=12&output=embed`
        : undefined;
    return (_jsxs("div", { className: "space-y-8", children: [_jsxs("button", { onClick: () => navigate(-1), className: "inline-flex items-center gap-2 rounded-full border border-input px-4 py-2 text-sm transition hover:border-primary/70", children: [_jsx(ArrowLeft, { className: "h-4 w-4" }), " Back"] }), _jsxs("div", { className: "grid gap-6 lg:grid-cols-[1.5fr_0.9fr]", children: [_jsxs("div", { className: "space-y-6", children: [_jsx("div", { className: "overflow-hidden rounded-3xl bg-muted shadow-sm", children: _jsx("img", { src: destination.images[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', alt: destination.name, className: "h-[420px] w-full object-cover" }) }), _jsxs("div", { className: "space-y-4 rounded-3xl border border-border bg-card p-6 shadow-sm", children: [_jsxs("div", { className: "flex flex-wrap gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground", children: [_jsx("span", { className: "rounded-full bg-primary/10 px-3 py-1 text-primary", children: destination.category }), _jsx("span", { className: "rounded-full bg-muted px-3 py-1", children: destination.city }), _jsx("span", { className: "rounded-full bg-muted px-3 py-1", children: destination.state })] }), _jsx("h1", { className: "text-3xl font-semibold", children: destination.name }), _jsx("p", { className: "text-base leading-7 text-muted-foreground", children: destination.description }), _jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [_jsxs("div", { className: "rounded-3xl bg-background p-4", children: [_jsx("h3", { className: "text-sm uppercase tracking-[0.24em] text-muted-foreground", children: "Best time" }), _jsx("p", { className: "mt-2 font-medium", children: destination.bestTimeToVisit.join(', ') })] }), _jsxs("div", { className: "rounded-3xl bg-background p-4", children: [_jsx("h3", { className: "text-sm uppercase tracking-[0.24em] text-muted-foreground", children: "Budget" }), _jsx("p", { className: "mt-2 font-medium", children: destination.budgetRange })] })] })] }), _jsxs("section", { className: "grid gap-6 lg:grid-cols-2", children: [_jsxs("div", { className: "space-y-4 rounded-3xl border border-border bg-card p-6 shadow-sm", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(MapPin, { className: "h-5 w-5 text-primary" }), _jsx("h2", { className: "text-xl font-semibold", children: "Attractions" })] }), _jsx("div", { className: "space-y-4", children: destination.attractions.map((item) => (_jsxs("div", { className: "rounded-3xl border border-border p-4", children: [_jsx("h3", { className: "font-semibold", children: item.name }), _jsx("p", { className: "text-sm text-muted-foreground", children: item.description }), _jsx("div", { className: "mt-2 text-xs uppercase tracking-[0.24em] text-muted-foreground", children: item.type })] }, item.name))) })] }), _jsxs("div", { className: "space-y-4 rounded-3xl border border-border bg-card p-6 shadow-sm", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Heart, { className: "h-5 w-5 text-primary" }), _jsx("h2", { className: "text-xl font-semibold", children: "Famous foods" })] }), _jsx("ul", { className: "grid gap-3", children: destination.famousFoods.map((food) => (_jsx("li", { className: "rounded-3xl border border-border p-4 text-sm", children: food }, food))) })] })] }), _jsxs("section", { className: "rounded-3xl border border-border bg-card p-6 shadow-sm", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx(Compass, { className: "h-5 w-5 text-primary" }), _jsx("h2", { className: "text-xl font-semibold", children: "Travel tips" })] }), _jsx("ul", { className: "mt-4 list-disc space-y-3 pl-5 text-sm text-muted-foreground", children: destination.travelTips.map((tip) => (_jsx("li", { children: tip }, tip))) })] })] }), _jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "rounded-3xl border border-border bg-card p-6 shadow-sm", children: [_jsx("h2", { className: "text-xl font-semibold", children: "Nearby attractions" }), _jsx("div", { className: "mt-4 grid gap-3", children: destination.nearbyAttractions.map((item) => (_jsx("div", { className: "rounded-3xl border border-border p-4 text-sm", children: item }, item))) })] }), _jsxs("div", { className: "rounded-3xl border border-border bg-card p-6 shadow-sm", children: [_jsx("h2", { className: "text-xl font-semibold", children: "Map" }), mapSrc ? (_jsx("div", { className: "mt-4 overflow-hidden rounded-3xl border border-border", children: _jsx("iframe", { title: "Google Map", src: mapSrc, width: "100%", height: "320", loading: "lazy", className: "border-0" }) })) : (_jsx("p", { className: "mt-4 text-sm text-muted-foreground", children: "Map coordinates are unavailable for this destination." }))] })] })] })] }));
};
