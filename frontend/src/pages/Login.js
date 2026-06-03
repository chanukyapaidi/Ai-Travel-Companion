import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/Card';
export const Login = () => {
    const navigate = useNavigate();
    const { login, isLoading } = useAuth();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: '' }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        console.log('[Login] submit', formData);
        if (!formData.email) {
            setErrors({ email: 'Email is required' });
            return;
        }
        if (!formData.password) {
            setErrors({ password: 'Password is required' });
            return;
        }
        try {
            await login(formData);
            navigate('/dashboard');
        }
        catch (error) {
            console.error('[Login] error', error);
            setErrors({ submit: error?.message || 'Login failed. Please try again.' });
        }
    };
    return (_jsx("div", { className: "min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-background to-background/50", children: _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "w-full max-w-md", children: _jsxs(Card, { children: [_jsxs(CardHeader, { children: [_jsx(CardTitle, { className: "text-center", children: "Welcome Back" }), _jsx(CardDescription, { className: "text-center", children: "Sign in to your account to continue" })] }), _jsx(CardContent, { children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsx(Input, { label: "Email", type: "email", name: "email", value: formData.email, onChange: handleChange, error: errors.email, placeholder: "you@example.com" }), _jsx(Input, { label: "Password", type: "password", name: "password", value: formData.password, onChange: handleChange, error: errors.password, placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" }), errors.submit && (_jsx("div", { className: "bg-destructive/10 text-destructive px-4 py-2 rounded-lg text-sm", children: errors.submit })), _jsx(Button, { type: "submit", className: "w-full", isLoading: isLoading, children: "Sign In" }), _jsxs("p", { className: "text-center text-sm text-muted-foreground", children: ["Don't have an account?", ' ', _jsx(Link, { to: "/register", className: "text-primary hover:underline", children: "Sign up" })] })] }) })] }) }) }));
};
