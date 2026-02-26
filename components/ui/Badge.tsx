import React from 'react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

interface BadgeProps {
    label: string
    level?: RiskLevel | 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR'
    className?: string
    glow?: boolean
}

export const Badge: React.FC<BadgeProps> = ({ label, level = 'INFO', className, glow = true }) => {
    const getColors = () => {
        switch (level) {
            case 'LOW':
            case 'SUCCESS':
                return 'text-risk-low border-risk-low/30 bg-risk-low/10'
            case 'MEDIUM':
            case 'WARNING':
                return 'text-risk-medium border-risk-medium/30 bg-risk-medium/10'
            case 'HIGH':
                return 'text-risk-high border-risk-high/30 bg-risk-high/10'
            case 'CRITICAL':
            case 'ERROR':
                return 'text-risk-critical border-risk-critical/30 bg-risk-critical/10'
            default:
                return 'text-neon-blue border-neon-blue/30 bg-neon-blue/10'
        }
    }

    return (
        <span
            className={cn(
                "px-2.5 py-0.5 rounded-full border text-xs font-medium",
                getColors(),
                glow && "neon-glow",
                className
            )}
        >
            {label}
        </span>
    )
}
