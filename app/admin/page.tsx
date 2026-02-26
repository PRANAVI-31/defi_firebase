"use client"

import React, { useState } from 'react'
import { Settings, Users, ShieldAlert, Terminal, Save, Shield } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export default function AdminPage() {
    const [weights, setWeights] = useState({
        liquidity: 25,
        whale: 25,
        contract: 30,
        pattern: 20
    })

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight">Admin Control Center</h1>
                <p className="text-white/40 text-sm">Fine-tune risk algorithms, manage platform users, and monitor system health.</p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2 space-y-8">
                    <GlassCard className="p-0 overflow-hidden">
                        <div className="p-6 border-b border-white/[0.08] flex items-center justify-between">
                            <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                                <Users size={16} /> User Management
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-white/[0.02]">
                                        <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/[0.08]">User / Email</th>
                                        <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/[0.08]">Wallet</th>
                                        <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/[0.08]">Status</th>
                                        <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/[0.08]">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="text-xs">
                                    {[1, 2, 3].map(i => (
                                        <tr key={i} className="hover:bg-white/[0.02] transition-colors border-b border-white/[0.04]">
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col"><span className="font-bold">user_{i}@example.com</span><span className="text-[10px] text-white/30">Joined 2d ago</span></div>
                                            </td>
                                            <td className="px-6 py-4 font-mono text-white/60">0xabc...{i}45</td>
                                            <td className="px-6 py-4"><Badge label="ACTIVE" level="SUCCESS" /></td>
                                            <td className="px-6 py-4"><Button variant="ghost" size="sm" className="text-risk-critical">Block</Button></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </GlassCard>

                    <GlassCard className="p-6">
                        <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider flex items-center gap-2 mb-6">
                            <Terminal size={16} /> System Logs (Live)
                        </h3>
                        <div className="bg-black/40 rounded-xl p-4 font-mono text-[11px] h-64 overflow-y-auto space-y-1.5 border border-white/5 custom-scrollbar">
                            <p className="text-white/20">{"[2024-03-20 14:02:11] INFO: Initializing risk compute for 12 wallets..."}</p>
                            <p className="text-neon-blue">{"[2024-03-20 14:02:15] SUCCESS: Computed risk for 0x71...f676 (Score: 24)"}</p>
                            <p className="text-risk-critical">{"[2024-03-20 14:02:22] ERROR: Etherscan API rate limit reached. Retrying in 5s..."}</p>
                            <p className="text-white/20">{"[2024-03-20 14:02:28] INFO: New whale movement detected in ARB. Alert emitted."}</p>
                            <p className="text-neon-yellow">{"[2024-03-20 14:03:01] WARN: Unusual gas volume detected on Base network."}</p>
                        </div>
                    </GlassCard>
                </div>

                <div className="space-y-8">
                    <GlassCard className="p-6">
                        <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider flex items-center gap-2 mb-8">
                            <Settings size={16} /> Risk Weights
                        </h3>
                        <div className="space-y-8">
                            {Object.entries(weights).map(([key, val]) => (
                                <div key={key} className="space-y-3">
                                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                                        <span className="text-white/60">{key} Risk</span>
                                        <span className="text-neon-blue">{val}%</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={val}
                                        className="w-full h-1.5 bg-white/[0.04] rounded-full appearance-none cursor-pointer accent-neon-blue"
                                        onChange={(e) => setWeights({ ...weights, [key]: parseInt(e.target.value) })}
                                    />
                                </div>
                            ))}

                            <div className="pt-4 flex flex-col gap-3">
                                <div className="flex justify-between items-center text-xs font-bold">
                                    <span className="text-white/30 uppercase">Total Weight</span>
                                    <span className={Object.values(weights).reduce((a, b) => a + b, 0) === 100 ? 'text-neon-green' : 'text-risk-critical'}>
                                        {Object.values(weights).reduce((a, b) => a + b, 0)}%
                                    </span>
                                </div>
                                <Button className="w-full gap-2" variant="primary">
                                    <Save size={18} /> Update Weights
                                </Button>
                            </div>
                        </div>
                    </GlassCard>

                    <GlassCard className="p-6 border-neon-purple/20 bg-neon-purple/[0.02]">
                        <h3 className="text-neon-purple font-bold uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
                            <Shield size={16} /> Security Status
                        </h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-white/60">Node Version</span>
                                <span className="text-white">v18.12.1</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-white/60">Database Load</span>
                                <span className="text-neon-green">Healthy (12%)</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-white/60">API Latency</span>
                                <span className="text-neon-green">45ms</span>
                            </div>
                        </div>
                    </GlassCard>
                </div>
            </div>
        </div>
    )
}
