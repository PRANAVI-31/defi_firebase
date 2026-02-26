"use client"

import React, { useEffect, useState } from 'react'
import { X, AlertCircle, Info, Flame, ShieldAlert } from 'lucide-react'
import { Badge, RiskLevel } from '../ui/Badge'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export interface Notification {
    id: string
    type: string
    severity: RiskLevel
    message: string
    timestamp: Date
}

export const NotificationPopup = ({ notification, onClose }: { notification: Notification, onClose: () => void }) => {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
        const timer = setTimeout(() => {
            setIsVisible(false)
            setTimeout(onClose, 300)
        }, 5000)
        return () => clearTimeout(timer)
    }, [onClose])

    const getIcon = () => {
        switch (notification.severity) {
            case 'CRITICAL': return <Flame className="text-risk-critical" />
            case 'HIGH': return <ShieldAlert className="text-risk-high" />
            case 'MEDIUM': return <AlertCircle className="text-risk-medium" />
            default: return <Info className="text-risk-low" />
        }
    }

    return (
        <div
            className={cn(
                "fixed top-24 right-8 z-[100] transition-all duration-300 transform",
                isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
            )}
        >
            <div className="glass-card w-80 p-4 border-l-4 overflow-hidden relative" style={{ borderLeftColor: `var(--color-risk-${notification.severity.toLowerCase()})` }}>
                <button onClick={() => setIsVisible(false)} className="absolute top-2 right-2 text-white/40 hover:text-white">
                    <X size={16} />
                </button>

                <div className="flex gap-4">
                    <div className="mt-1">{getIcon()}</div>
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold uppercase tracking-widest text-white/40">{notification.type}</span>
                            <Badge label={notification.severity} level={notification.severity} glow={false} className="py-0 px-1.5" />
                        </div>
                        <p className="text-sm text-white/80 line-clamp-2 leading-relaxed">{notification.message}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
