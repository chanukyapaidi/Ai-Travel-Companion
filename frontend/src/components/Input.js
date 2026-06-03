import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { cn } from '../utils/cn';
export const Input = React.forwardRef(({ className, label, error, helperText, ...props }, ref) => {
    return (_jsxs("div", { className: "w-full", children: [label && (_jsx("label", { className: "block text-sm font-medium text-foreground mb-2", children: label })), _jsx("input", { ref: ref, className: cn('w-full px-4 py-2.5 rounded-lg border-2 border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all', error && 'border-destructive focus:ring-destructive', className), ...props }), error && _jsx("p", { className: "text-sm text-destructive mt-1", children: error }), helperText && !error && _jsx("p", { className: "text-sm text-muted-foreground mt-1", children: helperText })] }));
});
Input.displayName = 'Input';
