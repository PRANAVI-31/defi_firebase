"use client"

import React from 'react'
import { GlassCard } from '../ui/GlassCard'
import { clsx } from 'clsx'

export const ActivityHeatmap = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const [data, setData] = React.useState<number[][]>(() =>
        days.map(() => Array.from({ length: 24 }, () => 0))
    )
    const [pingCell, setPingCell] = React.useState<{ day: number, hour: number } | null>(null)

    React.useEffect(() => {
        setData(days.map(() => Array.from({ length: 24 }, () => Math.random())))
    }, [])

    // Simulate occasional live activity ping
    React.useEffect(() => {
        const interval = setInterval(() => {
            const day = Math.floor(Math.random() * 7)
            const hour = Math.floor(Math.random() * 24)
            setPingCell({ day, hour })

            // Increment the intensity of that cell slightly
            setData(prev => {
                const newData = [...prev.map(d => [...d])]
                newData[day][hour] = Math.min(1, newData[day][hour] + 0.1)
                return newData
            })

            setTimeout(() => setPingCell(null), 2000)
        }, 5000)
        return () => clearInterval(interval)
    }, [])

    return (
        <GlassCard className="h-full flex flex-col min-h-[350px]">
            <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider mb-6">Wallet Activity Heatmap (7D)</h3>

            <div className="flex-1 flex flex-col gap-1.5">
                <div className="flex justify-between mb-2">
                    {['12am', '6am', '12pm', '6pm', '11pm'].map(t => (
                        <span key={t} className="text-[10px] text-white/20 uppercase font-bold">{t}</span>
                    ))}
                </div>

                {days.map((day, dayIndex) => (
                    <div key={day} className="flex-1 flex gap-1.5 items-center">
                        <span className="w-8 text-[10px] text-white/30 font-bold uppercase">{day}</span>
                        <div className="flex-1 flex gap-1 h-full min-h-[12px]">
                            {data[dayIndex].map((intensity, i) => (
                                <div
                                    key={i}
                                    className={clsx(
                                        "flex-1 rounded-sm transition-all duration-700 hover:scale-110 relative group/cell",
                                        pingCell?.day === dayIndex && pingCell?.hour === i && "z-10"
                                    )}
                                    style={{
                                        backgroundColor: intensity > 0.8 ? '#00cfff' :
                                            intensity > 0.5 ? 'rgba(0, 207, 255, 0.4)' :
                                                intensity > 0.2 ? 'rgba(0, 207, 255, 0.1)' :
                                                    'rgba(255, 255, 255, 0.02)'
                                    }}
                                >
                                    {/* Ping Effect */}
                                    {pingCell?.day === dayIndex && pingCell?.hour === i && (
                                        <div className="absolute inset-0 bg-neon-blue rounded-sm animate-ping opacity-75" />
                                    )}

                                    {/* Tooltip */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2 bg-surface border border-white/10 rounded-lg text-[10px] whitespace-nowrap opacity-0 group-hover/cell:opacity-100 pointer-events-none z-30 shadow-xl transition-all translate-y-2 group-hover/cell:translate-y-0">
                                        <div className="font-black text-neon-blue mb-0.5">{day} {i}:00</div>
                                        <div className="text-white/60">Activity level: {Math.round(intensity * 100)}%</div>
                                        <div className="text-white/40 italic">{(intensity * 5).toFixed(1)}k Transferred</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 flex items-center justify-end gap-4">
                <span className="text-[10px] text-white/20 uppercase font-bold tracking-widest">Intensity</span>
                <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-sm bg-white/5" />
                    <div className="w-3 h-3 rounded-sm bg-neon-blue/20" />
                    <div className="w-3 h-3 rounded-sm bg-neon-blue/50" />
                    <div className="w-3 h-3 rounded-sm bg-neon-blue" />
                </div>
            </div>
        </GlassCard>
    )
}
