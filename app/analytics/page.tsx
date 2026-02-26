"use client"

import React from 'react'
import { LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area, CartesianGrid, Legend } from 'recharts'
import { GlassCard } from '@/components/ui/GlassCard'
import { Badge } from '@/components/ui/Badge'
import { TrendingUp, Activity, PieChart, BarChart3 } from 'lucide-react'

const riskHistory = [
    { day: '01/01', risk: 24 }, { day: '05/01', risk: 32 }, { day: '10/01', risk: 28 },
    { day: '15/01', risk: 45 }, { day: '20/01', risk: 52 }, { day: '25/01', risk: 38 },
    { day: '30/01', risk: 42 },
]

const volumeData = [
    { day: 'Mon', vol: 120, scam: 5 }, { day: 'Tue', vol: 250, scam: 12 }, { day: 'Wed', vol: 180, scam: 8 },
    { day: 'Thu', vol: 450, scam: 45 }, { day: 'Fri', vol: 320, scam: 20 }, { day: 'Sat', vol: 150, scam: 5 },
    { day: 'Sun', vol: 110, scam: 2 },
]

export default function AnalyticsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight">Advanced Analytics</h1>
                <p className="text-white/40 text-sm">Deep inspection of risk vectors, anomaly patterns, and cross-chain movements.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <GlassCard className="min-h-[400px] flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                            <TrendingUp size={16} /> Risk Trend Over Time
                        </h3>
                        <Badge label="+12% vs last month" level="WARNING" />
                    </div>
                    <div className="flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={riskHistory}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} />
                                <Tooltip contentStyle={{ background: '#111318', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                                <Line type="monotone" dataKey="risk" stroke="#ff8c42" strokeWidth={3} dot={{ fill: '#ff8c42', r: 4 }} activeDot={{ r: 6, strokeWidth: 0 }} animationDuration={1000} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>

                <GlassCard className="min-h-[400px] flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                            <Activity size={16} /> Volume Spikes vs. Anomalies
                        </h3>
                        <div className="flex gap-2">
                            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-neon-blue" /><span className="text-[10px] text-white/40 font-bold uppercase">Volume</span></div>
                            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-risk-critical" /><span className="text-[10px] text-white/40 font-bold uppercase">Anomalies</span></div>
                        </div>
                    </div>
                    <div className="flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={volumeData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} />
                                <Tooltip contentStyle={{ background: '#111318', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                                <Bar dataKey="vol" fill="#00cfff" radius={[4, 4, 0, 0]} opacity={0.6} />
                                <Bar dataKey="scam" fill="#ff3c6e" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>

                <GlassCard className="min-h-[400px] flex flex-col lg:col-span-2">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                            <BarChart3 size={16} /> System Load & Resource Usage
                        </h3>
                    </div>
                    <div className="flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={riskHistory}>
                                <defs>
                                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#b388ff" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#b388ff" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="day" hide />
                                <Tooltip
                                    contentStyle={{ background: '#111318', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                    itemStyle={{ color: '#b388ff' }}
                                />
                                <Area type="monotone" dataKey="risk" stroke="#b388ff" fillOpacity={1} fill="url(#colorUsage)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>
            </div>
        </div>
    )
}
