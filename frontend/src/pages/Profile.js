import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Heart, Plane, ShieldCheck, Tag } from 'lucide-react';
import { useAuthStore } from '../context/store';
import { authService } from '../services';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import toast from 'react-hot-toast';
export const Profile = () => {
    const { user, setUser } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        bio: '',
        profileImage: '',
        travelPreferences: {
            favoriteDestinations: [],
            preferredBudget: 'moderate',
            preferredTravelStyle: [],
            interests: [],
        },
    });
    const [newFavorite, setNewFavorite] = useState('');
    const [newStyle, setNewStyle] = useState('');
    const [newInterest, setNewInterest] = useState('');
    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                bio: user.bio || '',
                profileImage: user.profileImage || '',
                travelPreferences: {
                    favoriteDestinations: user.travelPreferences?.favoriteDestinations || [],
                    preferredBudget: user.travelPreferences?.preferredBudget || 'moderate',
                    preferredTravelStyle: user.travelPreferences?.preferredTravelStyle || [],
                    interests: user.travelPreferences?.interests || [],
                },
            });
        }
    }, [user]);
    if (!user) {
        return (_jsx("div", { className: "flex items-center justify-center min-h-[50vh]", children: _jsx("p", { className: "text-muted-foreground", children: "Please sign in to view your profile." }) }));
    }
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };
    const handleBudgetChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            travelPreferences: {
                ...prev.travelPreferences,
                preferredBudget: e.target.value,
            },
        }));
    };
    const addFavorite = () => {
        if (!newFavorite.trim())
            return;
        setFormData((prev) => ({
            ...prev,
            travelPreferences: {
                ...prev.travelPreferences,
                favoriteDestinations: [...prev.travelPreferences.favoriteDestinations, newFavorite.trim()],
            },
        }));
        setNewFavorite('');
    };
    const removeFavorite = (index) => {
        setFormData((prev) => ({
            ...prev,
            travelPreferences: {
                ...prev.travelPreferences,
                favoriteDestinations: prev.travelPreferences.favoriteDestinations.filter((_, i) => i !== index),
            },
        }));
    };
    const addStyle = () => {
        if (!newStyle.trim())
            return;
        setFormData((prev) => ({
            ...prev,
            travelPreferences: {
                ...prev.travelPreferences,
                preferredTravelStyle: [...prev.travelPreferences.preferredTravelStyle, newStyle.trim()],
            },
        }));
        setNewStyle('');
    };
    const removeStyle = (index) => {
        setFormData((prev) => ({
            ...prev,
            travelPreferences: {
                ...prev.travelPreferences,
                preferredTravelStyle: prev.travelPreferences.preferredTravelStyle.filter((_, i) => i !== index),
            },
        }));
    };
    const addInterest = () => {
        if (!newInterest.trim())
            return;
        setFormData((prev) => ({
            ...prev,
            travelPreferences: {
                ...prev.travelPreferences,
                interests: [...prev.travelPreferences.interests, newInterest.trim()],
            },
        }));
        setNewInterest('');
    };
    const removeInterest = (index) => {
        setFormData((prev) => ({
            ...prev,
            travelPreferences: {
                ...prev.travelPreferences,
                interests: prev.travelPreferences.interests.filter((_, i) => i !== index),
            },
        }));
    };
    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const updatedUser = await authService.updateProfile(formData);
            setUser(updatedUser);
            setIsEditing(false);
            toast.success('Profile updated successfully!');
        }
        catch (err) {
            toast.error(err.response?.data?.message || 'Failed to update profile');
        }
        finally {
            setSaving(false);
        }
    };
    return (_jsxs("div", { className: "space-y-8 pb-12", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-3xl font-bold", children: "My Profile" }), _jsx("p", { className: "text-muted-foreground mt-1", children: "Manage your details, bio, and personal AI travel preferences." })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [_jsx("div", { className: "lg:col-span-1 space-y-6", children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "rounded-2xl border-2 border-border bg-card p-6 text-center space-y-6 relative overflow-hidden backdrop-blur-md bg-opacity-70", children: [_jsx("div", { className: "absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary to-accent" }), _jsx("div", { className: "flex justify-center", children: _jsx("div", { className: "w-32 h-32 rounded-full border-4 border-primary/20 bg-muted flex items-center justify-center overflow-hidden", children: formData.profileImage ? (_jsx("img", { src: formData.profileImage, alt: formData.name, className: "w-full h-full object-cover" })) : (_jsx(User, { className: "w-16 h-16 text-muted-foreground" })) }) }), _jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-bold", children: user.name }), _jsxs("p", { className: "text-sm text-muted-foreground flex items-center justify-center gap-1.5 mt-1", children: [_jsx(Mail, { className: "w-4 h-4" }), user.email] }), user.isVerified && (_jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-0.5 mt-3 rounded-full text-xs font-semibold bg-green-500/10 text-green-500 border border-green-500/20", children: [_jsx(ShieldCheck, { className: "w-3.5 h-3.5" }), " Verified User"] }))] }), _jsxs("div", { className: "border-t border-border pt-6 text-left", children: [_jsx("p", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2", children: "Bio" }), _jsx("p", { className: "text-sm leading-relaxed text-foreground/90", children: user.bio || "No bio added yet. Add a short bio to let your Travel AI know you better!" })] }), _jsx("div", { className: "border-t border-border pt-6", children: !isEditing ? (_jsx(Button, { className: "w-full", onClick: () => setIsEditing(true), children: "Edit Profile & Preferences" })) : (_jsxs("div", { className: "flex gap-2", children: [_jsx(Button, { variant: "outline", className: "flex-1", onClick: () => setIsEditing(false), children: "Cancel" }), _jsx(Button, { className: "flex-1", onClick: handleSave, isLoading: saving, children: "Save" })] })) })] }) }), _jsx("div", { className: "lg:col-span-2 space-y-6", children: _jsxs(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.1 }, className: "rounded-2xl border-2 border-border bg-card p-6 space-y-6", children: [_jsxs("h3", { className: "text-xl font-bold flex items-center gap-2 border-b border-border pb-3", children: [_jsx(Plane, { className: "w-5 h-5 text-primary" }), "Travel Preferences & AI Customization"] }), isEditing ? (_jsxs("form", { onSubmit: handleSave, className: "space-y-6", children: [_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [_jsx(Input, { label: "Full Name", name: "name", value: formData.name, onChange: handleInputChange, placeholder: "Enter your name" }), _jsx(Input, { label: "Profile Image URL", name: "profileImage", value: formData.profileImage, onChange: handleInputChange, placeholder: "https://example.com/image.jpg" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground mb-1.5", children: "Bio" }), _jsx("textarea", { name: "bio", value: formData.bio, onChange: handleInputChange, rows: 3, className: "w-full rounded-lg border-2 border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent", placeholder: "Tell us about yourself..." })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-foreground mb-1.5", children: "Preferred Budget Class" }), _jsxs("select", { value: formData.travelPreferences.preferredBudget, onChange: handleBudgetChange, className: "w-full rounded-lg border-2 border-input bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent", children: [_jsx("option", { value: "budget", children: "Budget (Highly economic)" }), _jsx("option", { value: "moderate", children: "Moderate (Standard comfort)" }), _jsx("option", { value: "luxury", children: "Luxury (Premium travel)" })] })] }) }), _jsxs("div", { className: "space-y-3", children: [_jsx("label", { className: "block text-sm font-medium text-foreground", children: "Favorite Destinations" }), _jsxs("div", { className: "flex gap-2", children: [_jsx(Input, { value: newFavorite, onChange: (e) => setNewFavorite(e.target.value), placeholder: "e.g. Paris, Goa, Tokyo", className: "flex-1" }), _jsx(Button, { type: "button", onClick: addFavorite, variant: "outline", children: "Add" })] }), _jsx("div", { className: "flex flex-wrap gap-2 mt-2", children: formData.travelPreferences.favoriteDestinations.map((dest, i) => (_jsxs("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20", children: [dest, _jsx("button", { type: "button", onClick: () => removeFavorite(i), className: "hover:text-red-500 font-bold", children: "\u00D7" })] }, i))) })] }), _jsxs("div", { className: "space-y-3", children: [_jsx("label", { className: "block text-sm font-medium text-foreground", children: "Preferred Travel Styles" }), _jsxs("div", { className: "flex gap-2", children: [_jsx(Input, { value: newStyle, onChange: (e) => setNewStyle(e.target.value), placeholder: "e.g. Adventure, Backpacking, Leisure", className: "flex-1" }), _jsx(Button, { type: "button", onClick: addStyle, variant: "outline", children: "Add" })] }), _jsx("div", { className: "flex flex-wrap gap-2 mt-2", children: formData.travelPreferences.preferredTravelStyle.map((style, i) => (_jsxs("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20", children: [style, _jsx("button", { type: "button", onClick: () => removeStyle(i), className: "hover:text-red-500 font-bold", children: "\u00D7" })] }, i))) })] }), _jsxs("div", { className: "space-y-3", children: [_jsx("label", { className: "block text-sm font-medium text-foreground", children: "Interests / Hobbies" }), _jsxs("div", { className: "flex gap-2", children: [_jsx(Input, { value: newInterest, onChange: (e) => setNewInterest(e.target.value), placeholder: "e.g. Beaches, Nightlife, Hiking, Museums", className: "flex-1" }), _jsx(Button, { type: "button", onClick: addInterest, variant: "outline", children: "Add" })] }), _jsx("div", { className: "flex flex-wrap gap-2 mt-2", children: formData.travelPreferences.interests.map((int, i) => (_jsxs("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-muted text-muted-foreground border border-border", children: [int, _jsx("button", { type: "button", onClick: () => removeInterest(i), className: "hover:text-red-500 font-bold", children: "\u00D7" })] }, i))) })] }), _jsx("div", { className: "flex justify-end pt-4", children: _jsx(Button, { type: "submit", isLoading: saving, children: "Save Changes" }) })] })) : (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2", children: "Preferred Budget Tier" }), _jsx("p", { className: "text-lg font-bold text-primary capitalize", children: user.travelPreferences?.preferredBudget || 'Moderate' })] }), _jsxs("div", { className: "border-t border-border pt-4", children: [_jsxs("p", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2", children: [_jsx(Heart, { className: "w-4 h-4 text-red-500" }), "Favorite Destinations"] }), formData.travelPreferences.favoriteDestinations.length > 0 ? (_jsx("div", { className: "flex flex-wrap gap-2", children: formData.travelPreferences.favoriteDestinations.map((dest, i) => (_jsx("span", { className: "px-3.5 py-1.5 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20", children: dest }, i))) })) : (_jsx("p", { className: "text-sm text-muted-foreground", children: "No destinations listed yet. Edit profile to add some!" }))] }), _jsxs("div", { className: "border-t border-border pt-4", children: [_jsxs("p", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2", children: [_jsx(Plane, { className: "w-4 h-4 text-accent" }), "Preferred Travel Styles"] }), formData.travelPreferences.preferredTravelStyle.length > 0 ? (_jsx("div", { className: "flex flex-wrap gap-2", children: formData.travelPreferences.preferredTravelStyle.map((style, i) => (_jsx("span", { className: "px-3.5 py-1.5 rounded-full text-xs font-bold bg-accent/10 text-accent border border-accent/20", children: style }, i))) })) : (_jsx("p", { className: "text-sm text-muted-foreground", children: "No travel styles configured." }))] }), _jsxs("div", { className: "border-t border-border pt-4", children: [_jsxs("p", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2", children: [_jsx(Tag, { className: "w-4 h-4 text-muted-foreground" }), "Interests & Activities"] }), formData.travelPreferences.interests.length > 0 ? (_jsx("div", { className: "flex flex-wrap gap-2", children: formData.travelPreferences.interests.map((interest, i) => (_jsx("span", { className: "px-3.5 py-1.5 rounded-full text-xs font-bold bg-muted text-muted-foreground border border-border", children: interest }, i))) })) : (_jsx("p", { className: "text-sm text-muted-foreground", children: "No interests listed." }))] })] }))] }) })] })] }));
};
export default Profile;
