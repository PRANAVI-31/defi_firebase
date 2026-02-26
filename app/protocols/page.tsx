"use client"

import React, { useState, useEffect } from 'react'
import { Search, ShieldAlert, Zap, Lock, BookOpen, Activity } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ResponsiveContainer, AreaChart, Area } from 'recharts'
const mockProtocols = [
    { name: 'Aave V3', status: 'AUDITED', admin: false, tvl: '$2.4B', change: '+1.2%', rugScore: 12, spark: [10, 20, 15, 30, 25, 40] },
    { name: 'Curve Finance', status: 'AUDITED', admin: true, tvl: '$1.8B', change: '-4.5%', rugScore: 45, spark: [40, 35, 38, 30, 25, 20] },
    { name: 'RiskPool Finance', status: 'FLAGGED', admin: true, tvl: '$120M', change: '+45%', rugScore: 92, spark: [5, 10, 8, 50, 45, 90] },
]

export default function ProtocolsPage() {
    const [protocols, setProtocols] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Simulate loading
        const timer = setTimeout(() => {
            setProtocols(mockProtocols)
            setLoading(false)
        }, 800)
        return () => clearTimeout(timer)
    }, [])
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight">Protocol Risk Scanner</h1>
                <p className="text-white/40 text-sm">Monitor TVL fluctuations, audit status, and contract permissions of DeFi protocols.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <GlassCard className="p-4 mb-6">
                        <div className="flex gap-4">
                            <div className="flex-1 relative group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-neon-blue transition-colors" size={20} />
                                <input
                                    type="text"
                                    placeholder="Enter protocol name or contract address..."
                                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl py-2.5 pl-12 pr-4 outline-none focus:border-neon-blue/50 transition-all text-sm"
                                />
                            </div>
                            <Button>Scan Protocol</Button>
                        </div>
                    </GlassCard>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-12 text-white/20">
                            <Activity className="animate-spin mb-4" size={48} />
                            <p>Scanning Protocols...</p>
                        </div>
                    ) : protocols.length > 0 ? (
                        <div className="space-y-4">
                            {protocols.map((protocol) => (
                                <GlassCard key={protocol.name} className="flex items-center gap-8 group">
                                    <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-neon-blue shrink-0">
                                        <Zap size={24} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-lg mb-1">{protocol.name}</h3>
                                        <div className="flex gap-3">
                                            <Badge label={protocol.status} level={protocol.status === 'AUDITED' ? 'SUCCESS' : protocol.status === 'FLAGGED' ? 'CRITICAL' : 'WARNING'} />
                                            {protocol.admin && <Badge label="Admin Keys Active" level="CRITICAL" glow={false} />}
                                        </div>
                                    </div>

                                    <div className="w-24 flex flex-col items-end">
                                        <span className="text-[10px] text-white/20 font-bold uppercase">TVL</span>
                                        <span className="text-sm font-bold">{protocol.tvl}</span>
                                        <span className={`text-[10px] font-bold ${protocol.change.startsWith('+') ? 'text-neon-green' : 'text-risk-critical'}`}>
                                            {protocol.change}
                                        </span>
                                    </div>

                                    <div className="w-32 h-12 bg-white/[0.02] rounded-lg p-1">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={protocol.spark.map((v: number, i: number) => ({ v, i }))}>
                                                <Area type="monotone" dataKey="v" stroke={protocol.rugScore > 50 ? '#ff3c6e' : '#00ff88'} fillOpacity={0.2} fill={protocol.rugScore > 50 ? '#ff3c6e' : '#00ff88'} strokeWidth={2} isAnimationActive={false} />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>

                                    <div className="w-20 flex flex-col items-center">
                                        <span className="text-[10px] text-white/20 font-bold uppercase mb-1">Rug Score</span>
                                        <span className={`text-lg font-black ${protocol.rugScore > 70 ? 'text-risk-critical' : protocol.rugScore > 40 ? 'text-risk-medium' : 'text-risk-low'}`}>
                                            {protocol.rugScore}
                                        </span>
                                    </div>
                                </GlassCard>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-white/20">
                            <p>No protocols found.</p>
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                    <GlassCard className="bg-risk-critical/5 border-risk-critical/20">
                        <h4 className="text-risk-critical font-bold uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
                            <ShieldAlert size={16} /> Danger Zone
                        </h4>
                        <div className="space-y-4">
                            <div className="p-3 bg-white/[0.04] rounded-xl border border-white/[0.08]">
                                <p className="text-xs font-bold text-white/80 mb-1">Untrusted Protocols Detected</p>
                                <p className="text-[10px] text-white/40 leading-relaxed">RiskPool Finance has shown a 45% TVL spike in 2h. This is a common pump-and-dump signal.</p>
                            </div>
                        </div>
                    </GlassCard>

                    <GlassCard>
                        <h4 className="text-white/40 font-bold uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
                            <BookOpen size={16} /> Latest Audits
                        </h4>
                        <div className="space-y-3">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center justify-between text-xs">
                                    <span className="text-white/60">Aave V3 Core</span>
                                    <span className="text-neon-green font-bold">Passed</span>
                                </div>
                            ))}
                        </div>
                    </GlassCard>
                </div>
            </div>
        </div>
    )
}
