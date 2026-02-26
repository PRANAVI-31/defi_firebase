"use client"

import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { GlassCard } from '../ui/GlassCard'

const data = [
    { name: 'Uniswap V3', value: 45, color: '#00cfff' },
    { name: 'Aave V3', value: 25, color: '#b388ff' },
    { name: 'Curve', value: 15, color: '#ffd93d' },
    { name: 'Lido', value: 10, color: '#00ff88' },
    { name: 'Others', value: 5, color: '#ff3c6e' },
]

export const ProtocolExposure = () => {
    return (
        <GlassCard className="h-full flex flex-col min-h-[350px]">
            <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider mb-6">Protocol Exposure</h3>

            <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Tooltip
                            contentStyle={{ background: '#111318', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                            isAnimationActive={true}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} opacity={0.8} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-y-3 mt-4">
                {data.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs text-white/60 truncate">{item.name}</span>
                        <span className="text-xs font-bold text-white ml-auto">{item.value}%</span>
                    </div>
                ))}
            </div>
        </GlassCard>
    )
}
