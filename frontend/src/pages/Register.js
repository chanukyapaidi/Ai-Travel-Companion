import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/Card';
export const Register = () => {
    const navigate = useNavigate();
    const { register, isLoading } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: '' }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        const newErrors = {};
        if (!formData.name)
            newErrors.name = 'Name is required';
        if (!formData.email)
            newErrors.email = 'Email is required';
        if (!formData.password) {
            newErrors.password = 'Password is required';
        }
        else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }
        else if (!passwordRegex.test(formData.password)) {
            newErrors.password = 'Password must contain uppercase, lowercase, and number';
        }
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        try {
            await register(formData);
            navigate('/dashboard');
        }
        catch (error) {
            setErrors({ submit: error?.message || 'Registration failed. Please try again.' });
        }
    };
    return (_jsx("div", { className: "min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-background to-background/50", children: _jsx(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6 }, className: "w-full max-w-md", children: _jsxs(Card, { children: [_jsxs(CardHeader, { children: [_jsx(CardTitle, { className: "text-center", children: "Create Account" }), _jsx(CardDescription, { className: "text-center", children: "Join us to start planning your trips with AI" })] }), _jsx(CardContent, { children: _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsx(Input, { label: "Full Name", type: "text", name: "name", value: formData.name, onChange: handleChange, error: errors.name, placeholder: "John Doe" }), _jsx(Input, { label: "Email", type: "email", name: "email", value: formData.email, onChange: handleChange, error: errors.email, placeholder: "you@example.com" }), _jsx(Input, { label: "Password", type: "password", name: "password", value: formData.password, onChange: handleChange, error: errors.password, placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", helperText: "At least 8 characters" }), _jsx(Input, { label: "Confirm Password", type: "password", name: "confirmPassword", value: formData.confirmPassword, onChange: handleChange, error: errors.confirmPassword, placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" }), errors.submit && (_jsx("div", { className: "bg-destructive/10 text-destructive px-4 py-2 rounded-lg text-sm", children: errors.submit })), _jsx(Button, { type: "submit", className: "w-full", isLoading: isLoading, children: "Create Account" }), _jsxs("p", { className: "text-center text-sm text-muted-foreground", children: ["Already have an account?", ' ', _jsx(Link, { to: "/login", className: "text-primary hover:underline", children: "Sign in" })] })] }) })] }) }) }));
};
