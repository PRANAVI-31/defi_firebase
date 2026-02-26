"use client"

import React from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { GlassCard } from '../ui/GlassCard'

const data = [
    { time: 'Mon', gas: 25 },
    { time: 'Tue', gas: 45 },
    { time: 'Wed', gas: 30 },
    { time: 'Thu', gas: 85 },
    { time: 'Fri', gas: 40 },
    { time: 'Sat', gas: 20 },
    { time: 'Sun', gas: 35 },
]

export const GasAnalytics = () => {
    return (
        <GlassCard className="h-full flex flex-col min-h-[300px]">
            <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider mb-6">Gas Fee Analytics (7D)</h3>

            <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorGas" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#00cfff" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#00cfff" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis
                            dataKey="time"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }}
                        />
                        <Tooltip
                            contentStyle={{ background: '#111318', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                            itemStyle={{ color: '#00cfff' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="gas"
                            stroke="#00cfff"
                            fillOpacity={1}
                            fill="url(#colorGas)"
                            strokeWidth={3}
                            isAnimationActive={true}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </GlassCard>
    )
}
