import React from 'react'
import { GlassCard } from '../ui/GlassCard'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

interface KPICardProps {
    title: string
    value: string | number
    change?: number
    icon: React.ElementType
    color?: string
}

export const KPICard: React.FC<KPICardProps> = ({ title, value, change, icon: Icon, color = "text-neon-blue" }) => {
    return (
        <GlassCard className="flex items-center justify-between overflow-hidden relative group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-current opacity-[0.03] rounded-full blur-2xl group-hover:opacity-[0.06] transition-opacity" />

            <div>
                <p className="text-white/40 text-xs font-bold uppercase tracking-wider mb-1">{title}</p>
                <div className="flex items-baseline gap-2">
                    <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
                    {change !== undefined && (
                        <div className={cn(
                            "flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded",
                            change >= 0 ? "bg-risk-low/10 text-risk-low" : "bg-risk-critical/10 text-risk-critical"
                        )}>
                            {change >= 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                            {Math.abs(change)}%
                        </div>
                    )}
                </div>
            </div>

            <div className={cn("p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08]", color)}>
                <Icon size={24} />
            </div>
        </GlassCard>
    )
}
