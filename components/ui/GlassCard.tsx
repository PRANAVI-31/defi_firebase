import React from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

interface GlassCardProps {
    children: React.ReactNode
    className?: string
    hover?: boolean
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, hover = true }) => {
    return (
        <div
            className={cn(
                "bg-white/[0.04] backdrop-blur-md border border-white/[0.08] rounded-2xl p-6 shadow-xl transition-all duration-300",
                hover && "hover:bg-white/[0.06] hover:border-white/[0.12] hover:shadow-2xl",
                className
            )}
        >
            {children}
        </div>
    )
}
