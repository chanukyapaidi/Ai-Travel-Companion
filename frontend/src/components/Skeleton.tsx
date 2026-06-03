import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../utils/cn';

interface SkeletonProps extends HTMLMotionProps<'div'> {}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, ...props }, ref) => (
    <motion.div
      ref={ref}
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className={cn('bg-muted rounded-lg', className)}
      {...props}
    />
  )
);

Skeleton.displayName = 'Skeleton';

export const CardSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-12 w-1/3" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-5/6" />
    <Skeleton className="h-10 w-24" />
  </div>
);
