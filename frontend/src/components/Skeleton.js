import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';
export const Skeleton = React.forwardRef(({ className, ...props }, ref) => (_jsx(motion.div, { ref: ref, animate: { opacity: [0.5, 1, 0.5] }, transition: { duration: 1.5, repeat: Infinity }, className: cn('bg-muted rounded-lg', className), ...props })));
Skeleton.displayName = 'Skeleton';
export const CardSkeleton = () => (_jsxs("div", { className: "space-y-4", children: [_jsx(Skeleton, { className: "h-12 w-1/3" }), _jsx(Skeleton, { className: "h-4 w-full" }), _jsx(Skeleton, { className: "h-4 w-5/6" }), _jsx(Skeleton, { className: "h-10 w-24" })] }));
