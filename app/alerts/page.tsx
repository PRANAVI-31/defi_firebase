"use client"

import React, { useState } from 'react'
import { Bell, Search, Filter, CheckCircle, Trash2, ShieldAlert, Droplets, Zap } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const mockAlerts = [
    { id: '1', type: 'WHALE_MOVEMENT', severity: 'HIGH', message: 'Whale wallet 0x3f1...8e21 moved 1.2M ARB to Binance.', time: '12m ago', read: false },
    { id: '2', type: 'SCAM_DETECTED', severity: 'CRITICAL', message: 'Honeypot behavior detected in "TigerPoolV2" contract.', time: '45m ago', read: false },
    { id: '3', type: 'LIQUIDITY_CHANGE', severity: 'MEDIUM', message: 'SushiSwap TVL dropped by 12.8% in the last hour.', time: '1h ago', read: true },
    { id: '4', type: 'SUSPICIOUS_TX', severity: 'HIGH', message: 'Circular transfer pattern detected in wallet 0xabc...def.', time: '3h ago', read: true },
]

export default function AlertsPage() {
    const [filter, setFilter] = useState('ALL')

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight">Risk Alerts</h1>
                    <p className="text-white/40 text-sm">Manage and review real-time security notifications for your monitored assets.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" size="sm" className="gap-2">
                        <CheckCircle size={16} />
                        Mark All Read
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                        <Trash2 size={16} />
                        Clear Read
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="space-y-4">
                    <GlassCard className="p-4">
                        <h4 className="text-[10px] text-white/20 font-bold uppercase tracking-widest mb-4">Filter by Type</h4>
                        <div className="space-y-1">
                            {['ALL', 'WHALE', 'RUG_PULL', 'SCAM', 'SUSPICIOUS'].map(t => (
                                <button
                                    key={t}
                                    onClick={() => setFilter(t)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${filter === t ? 'bg-neon-blue/10 text-neon-blue' : 'text-white/60 hover:bg-white/[0.04]'}`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </GlassCard>

                    <GlassCard className="p-4">
                        <h4 className="text-[10px] text-white/20 font-bold uppercase tracking-widest mb-4">Alert Distribution</h4>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-white/40">Critical</span>
                                <span className="text-risk-critical font-bold">1</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-white/40">High</span>
                                <span className="text-risk-high font-bold">5</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-white/40">Medium</span>
                                <span className="text-risk-medium font-bold">12</span>
                            </div>
                        </div>
                    </GlassCard>
                </div>

                <div className="lg:col-span-3 space-y-4">
                    <GlassCard className="p-3">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-neon-blue transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search alerts by message or transaction..."
                                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl py-2 pl-12 pr-4 outline-none focus:border-neon-blue/40 transition-all text-sm"
                            />
                        </div>
                    </GlassCard>

                    <div className="space-y-3">
                        {mockAlerts.map((alert) => (
                            <GlassCard key={alert.id} className={`p-5 flex items-start gap-5 group transition-all ${!alert.read ? 'bg-white/[0.06] border-neon-blue/20' : ''}`}>
                                <div className={`mt-1 p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] ${alert.severity === 'CRITICAL' ? 'text-risk-critical' : 'text-neon-blue'}`}>
                                    {alert.type === 'WHALE_MOVEMENT' ? <Droplets size={20} /> :
                                        alert.type === 'SCAM_DETECTED' ? <ShieldAlert size={20} /> :
                                            <Zap size={20} />}
                                </div>

                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{alert.type.replace('_', ' ')}</span>
                                            <Badge label={alert.severity} level={alert.severity as any} glow={!alert.read} />
                                        </div>
                                        <span className="text-[10px] text-white/20 font-bold uppercase">{alert.time}</span>
                                    </div>
                                    <p className="text-sm text-white/80 leading-relaxed font-medium">{alert.message}</p>
                                </div>

                                {!alert.read && (
                                    <div className="w-2 h-2 rounded-full bg-neon-blue mt-2 animate-pulse" />
                                )}
                            </GlassCard>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
