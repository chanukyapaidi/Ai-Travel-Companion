import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore, useUIStore } from './context/store';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import CreateTrip from './pages/CreateTrip';
import TripsPage from './pages/TripsPage';
import { Explore } from './pages/Explore';
import { Chat } from './pages/Chat';
import { Favorites } from './pages/Favorites';
import { Expenses } from './pages/Expenses';
import { Settings } from './pages/Settings';
import { Profile } from './pages/Profile';
import { DestinationDetails } from './pages/DestinationDetails';
import { StatePage } from './pages/StatePage';
const ProtectedRoute = ({ children }) => {
    const token = useAuthStore((state) => state.token);
    if (!token) {
        return _jsx(Navigate, { to: "/login", replace: true });
    }
    return _jsx(_Fragment, { children: children });
};
const AppLayout = ({ children }) => {
    const token = useAuthStore((state) => state.token);
    if (!token) {
        return _jsx(_Fragment, { children: children });
    }
    return (_jsxs("div", { className: "flex min-h-screen", children: [_jsx(Sidebar, {}), _jsxs("div", { className: "flex-1 flex flex-col", children: [_jsx(Header, {}), _jsx("main", { className: "flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6", children: _jsx("div", { className: "max-w-7xl mx-auto", children: children }) })] })] }));
};
export const App = () => {
    const theme = useUIStore((state) => state.theme);
    useEffect(() => {
        console.log('[App] render theme=', theme);
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        }
        else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);
    return (_jsxs(Router, { children: [_jsx(AppLayout, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Landing, {}) }), _jsx(Route, { path: "/login", element: _jsx(Login, {}) }), _jsx(Route, { path: "/register", element: _jsx(Register, {}) }), _jsx(Route, { path: "/dashboard", element: _jsx(ProtectedRoute, { children: _jsx(Dashboard, {}) }) }), _jsx(Route, { path: "/trips", element: _jsx(ProtectedRoute, { children: _jsx(TripsPage, {}) }) }), _jsx(Route, { path: "/trips/create", element: _jsx(ProtectedRoute, { children: _jsx(CreateTrip, {}) }) }), _jsx(Route, { path: "/explore", element: _jsx(ProtectedRoute, { children: _jsx(Explore, {}) }) }), _jsx(Route, { path: "/destinations/:id", element: _jsx(ProtectedRoute, { children: _jsx(DestinationDetails, {}) }) }), _jsx(Route, { path: "/states/:code", element: _jsx(ProtectedRoute, { children: _jsx(StatePage, {}) }) }), _jsx(Route, { path: "/chat", element: _jsx(ProtectedRoute, { children: _jsx(Chat, {}) }) }), _jsx(Route, { path: "/favorites", element: _jsx(ProtectedRoute, { children: _jsx(Favorites, {}) }) }), _jsx(Route, { path: "/expenses", element: _jsx(ProtectedRoute, { children: _jsx(Expenses, {}) }) }), _jsx(Route, { path: "/settings", element: _jsx(ProtectedRoute, { children: _jsx(Settings, {}) }) }), _jsx(Route, { path: "/profile", element: _jsx(ProtectedRoute, { children: _jsx(Profile, {}) }) }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/", replace: true }) })] }) }), _jsx(Toaster, { position: "top-right" })] }));
};
