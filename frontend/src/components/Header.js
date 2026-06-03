import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useNavigate } from 'react-router-dom';
import { Menu, LogOut, User, Moon, Sun } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useUIStore } from '../context/store';
import { Button } from './Button';
export const Header = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const { theme, setTheme, toggleSidebar } = useUIStore();
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate('/');
    };
    return (_jsx("header", { className: "border-b-2 border-border bg-card sticky top-0 z-40", children: _jsx("div", { className: "px-4 sm:px-6 lg:px-8 py-4", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-4", children: [_jsx("button", { onClick: toggleSidebar, className: "lg:hidden p-2 hover:bg-accent/10 rounded-lg transition", children: _jsx(Menu, { className: "w-5 h-5" }) }), _jsxs(Link, { to: "/", className: "flex items-center gap-2 font-bold text-xl", children: [_jsx("span", { className: "text-primary", children: "\u2708\uFE0F" }), "Travel AI"] })] }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsx("button", { onClick: () => setTheme(theme === 'light' ? 'dark' : 'light'), className: "p-2 hover:bg-accent/10 rounded-lg transition", children: theme === 'light' ? _jsx(Moon, { className: "w-5 h-5" }) : _jsx(Sun, { className: "w-5 h-5" }) }), isAuthenticated ? (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Link, { to: "/profile", children: _jsxs(Button, { variant: "outline", size: "sm", className: "gap-2", children: [_jsx(User, { className: "w-4 h-4" }), user?.name] }) }), _jsx(Button, { onClick: handleLogout, variant: "outline", size: "sm", className: "gap-2", children: _jsx(LogOut, { className: "w-4 h-4" }) })] })) : (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Link, { to: "/login", children: _jsx(Button, { variant: "outline", size: "sm", children: "Login" }) }), _jsx(Link, { to: "/register", children: _jsx(Button, { size: "sm", children: "Sign Up" }) })] }))] })] }) }) }));
};
