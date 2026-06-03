import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Heart, MapPin, Trash2 } from 'lucide-react';
import { favoriteService } from '../services';
import { Button } from '../components/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Input } from '../components/Input';
const initialFavoriteForm = {
    destination: '',
    type: 'destination',
    name: '',
    address: '',
    bookingUrl: '',
    rating: '',
};
export const Favorites = () => {
    const [favorites, setFavorites] = useState([]);
    const [formValues, setFormValues] = useState(initialFavoriteForm);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const fetchFavorites = async () => {
        setLoading(true);
        try {
            const items = await favoriteService.getFavorites();
            setFavorites(items);
        }
        catch (error) {
            console.error(error);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchFavorites();
    }, []);
    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormValues((prev) => ({ ...prev, [name]: value }));
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);
        try {
            await favoriteService.addFavorite({
                destination: formValues.destination,
                type: formValues.type,
                name: formValues.name,
                address: formValues.address,
                bookingUrl: formValues.bookingUrl,
                rating: formValues.rating ? Number(formValues.rating) : undefined,
                visited: false,
            });
            setFormValues(initialFavoriteForm);
            await fetchFavorites();
        }
        catch (error) {
            console.error(error);
        }
        finally {
            setSaving(false);
        }
    };
    const handleDelete = async (favoriteId) => {
        setLoading(true);
        try {
            await favoriteService.removeFavorite(favoriteId);
            setFavorites((prev) => prev.filter((item) => item._id !== favoriteId));
        }
        catch (error) {
            console.error(error);
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("div", { className: "space-y-8", children: [_jsxs("div", { className: "flex flex-col gap-3 md:flex-row md:items-center md:justify-between", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-3xl font-bold", children: "Favorites" }), _jsx("p", { className: "text-muted-foreground", children: "Save attractions, restaurants, and destinations for your next trip." })] }), _jsxs(Button, { className: "gap-2", children: [_jsx(Heart, { className: "w-4 h-4" }), " New favorite"] })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsx(CardTitle, { children: "Add a favorite place" }) }), _jsx(CardContent, { children: _jsxs("form", { onSubmit: handleSubmit, className: "grid gap-4 md:grid-cols-2", children: [_jsx(Input, { label: "Destination", name: "destination", value: formValues.destination, onChange: handleChange, placeholder: "Paris" }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground mb-2", children: "Type" }), _jsxs("select", { name: "type", value: formValues.type, onChange: handleChange, className: "w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent", children: [_jsx("option", { value: "destination", children: "Destination" }), _jsx("option", { value: "restaurant", children: "Restaurant" }), _jsx("option", { value: "accommodation", children: "Accommodation" }), _jsx("option", { value: "attraction", children: "Attraction" })] })] }), _jsx(Input, { label: "Name", name: "name", value: formValues.name, onChange: handleChange, placeholder: "Favorite cafe" }), _jsx(Input, { label: "Address", name: "address", value: formValues.address, onChange: handleChange, placeholder: "123 Main St" }), _jsx(Input, { label: "Booking URL", name: "bookingUrl", value: formValues.bookingUrl, onChange: handleChange, placeholder: "https://example.com" }), _jsx(Input, { label: "Rating", name: "rating", type: "number", min: "0", max: "5", step: "0.5", value: formValues.rating, onChange: handleChange, placeholder: "4.5" }), _jsx("div", { className: "md:col-span-2 flex justify-end", children: _jsx(Button, { type: "submit", isLoading: saving, children: "Add favorite" }) })] }) })] }), _jsx("div", { className: "space-y-4", children: loading ? (_jsx(Card, { children: _jsx(CardContent, { className: "py-12 text-center text-muted-foreground", children: "Loading favorites..." }) })) : favorites.length === 0 ? (_jsx(Card, { children: _jsxs(CardContent, { className: "py-12 text-center", children: [_jsx(MapPin, { className: "mx-auto h-12 w-12 text-muted-foreground" }), _jsx("p", { className: "text-muted-foreground", children: "Start saving your favorite destinations and experiences." })] }) })) : (_jsx("div", { className: "grid gap-4 md:grid-cols-2", children: favorites.map((favorite) => (_jsx(Card, { children: _jsxs(CardContent, { className: "space-y-3", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "rounded-full bg-primary/10 p-2 text-primary", children: _jsx(Heart, { className: "h-5 w-5" }) }), _jsxs("div", { children: [_jsx("h2", { className: "text-lg font-semibold", children: favorite.name || favorite.destination }), _jsx("p", { className: "text-sm text-muted-foreground capitalize", children: favorite.type })] })] }), favorite.address && _jsx("p", { className: "text-sm text-muted-foreground", children: favorite.address }), favorite.rating !== undefined && (_jsxs("p", { className: "text-sm text-muted-foreground", children: ["Rating: ", favorite.rating.toFixed(1)] })), _jsxs("div", { className: "flex items-center justify-between gap-4", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: favorite.destination }), _jsxs(Button, { variant: "destructive", size: "sm", onClick: () => handleDelete(favorite._id), children: [_jsx(Trash2, { className: "w-4 h-4 mr-2" }), " Remove"] })] })] }) }, favorite._id))) })) })] }));
};
