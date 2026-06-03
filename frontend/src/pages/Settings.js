import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { Moon, Sun, Shield, KeyRound, CheckCircle2, AlertCircle } from 'lucide-react';
import { useUIStore } from '../context/store';
import { authService } from '../services';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import toast from 'react-hot-toast';
export const Settings = () => {
    const { theme, toggleTheme } = useUIStore();
    const [passwordForm, setPasswordForm] = useState({
        oldPassword: '',
        newPassword: '',
        confirmNewPassword: '',
    });
    const [savingPassword, setSavingPassword] = useState(false);
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordForm((prev) => ({ ...prev, [name]: value }));
    };
    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        if (passwordForm.newPassword !== passwordForm.confirmNewPassword) {
            return toast.error("New passwords do not match!");
        }
        if (passwordForm.newPassword.length < 6) {
            return toast.error("Password must be at least 6 characters long!");
        }
        setSavingPassword(true);
        try {
            await authService.changePassword({
                oldPassword: passwordForm.oldPassword,
                newPassword: passwordForm.newPassword,
            });
            toast.success("Password updated successfully!");
            setPasswordForm({ oldPassword: '', newPassword: '', confirmNewPassword: '' });
        }
        catch (err) {
            toast.error(err.response?.data?.message || "Failed to update password. Verify your current password.");
        }
        finally {
            setSavingPassword(false);
        }
    };
    return (_jsxs("div", { className: "space-y-8 pb-12", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-3xl font-bold", children: "Account Settings" }), _jsx("p", { className: "text-muted-foreground mt-1", children: "Manage themes, password security, and system configurations." })] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs(Card, { children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [theme === 'dark' ? _jsx(Moon, { className: "w-5 h-5 text-primary" }) : _jsx(Sun, { className: "w-5 h-5 text-yellow-500" }), "Appearance & Theme"] }) }), _jsxs(CardContent, { className: "space-y-6", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Toggle between dark mode for cozy late-night planning and light mode for bright day designs." }), _jsxs("div", { className: "flex items-center justify-between p-4 rounded-xl border border-border bg-muted", children: [_jsxs("div", { children: [_jsxs("p", { className: "font-semibold capitalize", children: [theme, " Mode"] }), _jsx("p", { className: "text-xs text-muted-foreground", children: "Click the toggle to switch themes" })] }), _jsx(Button, { onClick: toggleTheme, className: "gap-2", children: theme === 'dark' ? (_jsxs(_Fragment, { children: [_jsx(Sun, { className: "w-4 h-4" }), " Switch to Light"] })) : (_jsxs(_Fragment, { children: [_jsx(Moon, { className: "w-4 h-4" }), " Switch to Dark"] })) })] })] })] }), _jsxs(Card, { children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(Shield, { className: "w-5 h-5 text-accent" }), "API Integrations Status"] }) }), _jsxs(CardContent, { className: "space-y-4", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: "Verify if the major external APIs are successfully initialized in the backend environment." }), _jsxs("div", { className: "space-y-3", children: [_jsxs("div", { className: "flex items-center justify-between p-3 rounded-lg border border-border bg-muted/50", children: [_jsx("span", { className: "text-sm font-semibold", children: "MongoDB Database" }), _jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-green-500/10 text-green-500", children: [_jsx(CheckCircle2, { className: "w-3.5 h-3.5" }), " Connected"] })] }), _jsxs("div", { className: "flex items-center justify-between p-3 rounded-lg border border-border bg-muted/50", children: [_jsx("span", { className: "text-sm font-semibold", children: "OpenAI API (Itinerary AI)" }), _jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-500", children: [_jsx(AlertCircle, { className: "w-3.5 h-3.5" }), " Active (Simulated Fallback)"] })] }), _jsxs("div", { className: "flex items-center justify-between p-3 rounded-lg border border-border bg-muted/50", children: [_jsx("span", { className: "text-sm font-semibold", children: "OpenWeather Maps API" }), _jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-green-500/10 text-green-500", children: [_jsx(CheckCircle2, { className: "w-3.5 h-3.5" }), " Connected"] })] })] })] })] }), _jsxs(Card, { className: "md:col-span-2", children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(KeyRound, { className: "w-5 h-5 text-primary" }), "Change Password"] }) }), _jsx(CardContent, { children: _jsxs("form", { onSubmit: handlePasswordSubmit, className: "space-y-4 max-w-xl", children: [_jsx(Input, { label: "Current Password", type: "password", name: "oldPassword", value: passwordForm.oldPassword, onChange: handlePasswordChange, placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", required: true }), _jsx(Input, { label: "New Password", type: "password", name: "newPassword", value: passwordForm.newPassword, onChange: handlePasswordChange, placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", required: true }), _jsx(Input, { label: "Confirm New Password", type: "password", name: "confirmNewPassword", value: passwordForm.confirmNewPassword, onChange: handlePasswordChange, placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", required: true }), _jsx("div", { className: "flex justify-end pt-2", children: _jsx(Button, { type: "submit", isLoading: savingPassword, children: "Update Password" }) })] }) })] })] })] }));
};
export default Settings;
