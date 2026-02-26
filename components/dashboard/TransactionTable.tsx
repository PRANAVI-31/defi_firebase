"use client"

import React from 'react'
import { GlassCard } from '../ui/GlassCard'
import { Badge } from '../ui/Badge'
import { ExternalLink, AlertTriangle } from 'lucide-react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

interface Transaction {
    hash: string
    from: string
    to: string
    value: string
    risk: string
    score: number
    time: string
}

const defaultTxs: Transaction[] = [
    { hash: '0x3a2b...4e5f', from: '0x123...456', to: '0x789...012', value: '45.5 ETH', risk: 'HIGH', score: 82, time: '2m ago' },
    { hash: '0x1c4d...8g9h', from: '0xabc...def', to: '0x123...456', value: '1,200 USDT', risk: 'MEDIUM', score: 45, time: '15m ago' },
    { hash: '0x5k6l...1m2n', from: '0x789...012', to: '0xabc...def', value: '0.12 ETH', risk: 'LOW', score: 12, time: '1h ago' },
    { hash: '0x9p0q...r5s6', from: '0x456...789', to: '0xxyz...abc', value: '50,000 USDC', risk: 'CRITICAL', score: 98, time: '3h ago' },
]

const RiskMeter = ({ score, level }: { score: number, level: string }) => {
    const getGradient = () => {
        if (score > 90) return 'from-risk-critical to-neon-red shadow-risk-critical/30'
        if (score > 70) return 'from-risk-high to-orange-500 shadow-risk-high/30'
        if (score > 40) return 'from-risk-medium to-neon-yellow shadow-risk-medium/30'
        return 'from-risk-low to-emerald-500 shadow-risk-low/30'
    }

    const getLevelColor = () => {
        if (score > 90) return 'text-risk-critical'
        if (score > 70) return 'text-risk-high'
        if (score > 40) return 'text-risk-medium'
        return 'text-risk-low'
    }

    return (
        <div className="flex flex-col gap-2 w-32 relative group/meter">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                <span className={clsx("transition-colors duration-500", getLevelColor())}>
                    {level}
                </span>
                <span className="text-white/40 tabular-nums">{score}%</span>
            </div>

            <div className={clsx("h-1.5 w-full bg-white/[0.04] rounded-full overflow-hidden border border-white/[0.04] relative", getLevelColor())}>
                <div
                    className={clsx(
                        "h-full bg-gradient-to-r transition-all duration-1000 ease-out shadow-[0_0_12px_-2px_currentColor] relative",
                        getGradient()
                    )}
                    style={{
                        width: `${score}%`,
                    }}
                >
                    {/* Gloss effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-50" />
                </div>
            </div>

            {/* Micro-sparkline hover effect simulation */}
            <div className="absolute -top-12 left-0 w-32 h-10 bg-black/80 backdrop-blur-md border border-white/10 rounded-lg p-2 opacity-0 group-hover/meter:opacity-100 transition-all pointer-events-none translate-y-2 group-hover/meter:translate-y-0 z-20">
                <div className="flex items-end gap-1 h-full">
                    {[40, 60, 45, 70, 50, 80, 75, score].map((h, i) => (
                        <div
                            key={i}
                            className="flex-1 bg-neon-blue/20 rounded-t-[1px]"
                            style={{ height: `${h}%` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export const TransactionTable = ({ data }: { data?: Transaction[] }) => {
    const displayTxs = data || defaultTxs
    return (
        <GlassCard className="col-span-full h-full overflow-hidden flex flex-col p-0">
            <div className="p-6 flex items-center justify-between border-b border-white/[0.08]">
                <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider">Recent Suspicious Transactions</h3>
                <button className="text-xs font-bold text-neon-blue hover:underline">View All</button>
            </div>

            <div className="overflow-x-auto overflow-y-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white/[0.02]">
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/[0.08]">Tx Hash</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/[0.08]">From / To</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/[0.08]">Value</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/[0.08]">Risk Score</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/[0.08]">Time</th>
                            <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/[0.08]"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayTxs.map((tx: Transaction, i: number) => (
                            <tr
                                key={`${tx.hash}-${i}`}
                                className={clsx(
                                    "group hover:bg-white/[0.02] transition-colors animate-in fade-in slide-in-from-left-4 duration-500",
                                    tx.risk === 'CRITICAL' && "bg-risk-critical/[0.03]"
                                )}
                                style={{ animationDelay: `${i * 100}ms` }}
                            >
                                <td className="px-6 py-4 font-mono text-xs text-neon-blue">{tx.hash}</td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-xs font-mono text-white/60">{tx.from}</span>
                                        <span className="text-[10px] text-white/20">to</span>
                                        <span className="text-xs font-mono text-white/60">{tx.to}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-xs font-bold">{tx.value}</td>
                                <td className="px-6 py-4">
                                    <RiskMeter score={tx.score} level={tx.risk} />
                                </td>
                                <td className="px-6 py-4 text-xs text-white/40">{tx.time}</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-2 rounded-lg hover:bg-white/[0.08] transition-colors text-white/20 hover:text-white">
                                        <ExternalLink size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </GlassCard>
    )
}

