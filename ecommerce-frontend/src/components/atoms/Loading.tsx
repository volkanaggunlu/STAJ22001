import { cn } from '@/lib/utils';
import React from 'react';

interface LoadingProps {
    className?: string;
    spinClassName?: string;
}

export default function Loading({ className, spinClassName }: LoadingProps) {
    return (
        <div className={cn("flex justify-center items-center h-screen", className)}>
            <div className={cn("animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500", spinClassName)}></div>
        </div>
    );
}