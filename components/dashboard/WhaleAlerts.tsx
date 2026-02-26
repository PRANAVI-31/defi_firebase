import React from 'react'
import { GlassCard } from '../ui/GlassCard'
import { Badge } from '../ui/Badge'
import { Droplets, TrendingUp } from 'lucide-react'

const whales = [
    { address: '0x3f1...8e21', amount: '1,200,000 ARB', percentage: '2.5% of supply', time: '12m ago', severity: 'HIGH' },
    { address: '0x7a8...4c90', amount: '45,000,000 USDC', percentage: '0.05% of supply', time: '45m ago', severity: 'MEDIUM' },
    { address: '0x1b2...9f01', amount: '5,000 ETH', percentage: '0.004% of supply', time: '2h ago', severity: 'LOW' },
    { address: '0xdead...beef', amount: '250,000 LINK', percentage: '1.2% of supply', time: '5h ago', severity: 'HIGH' },
]

export const WhaleAlerts = () => {
    return (
        <GlassCard className="h-full flex flex-col min-h-[350px]">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider">Top Whale Movements (24H)</h3>
                <Droplets size={18} className="text-neon-purple" />
            </div>

            <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                {whales.map((whale, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-between group hover:bg-white/[0.06] transition-all">
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-mono text-neon-blue">{whale.address}</span>
                                <Badge label={whale.severity} level={whale.severity as any} glow={false} className="py-0 px-1.5 h-4" />
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="text-sm font-bold text-white tracking-tight">{whale.amount}</span>
                                <span className="text-[10px] text-white/30 font-medium">({whale.percentage})</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-white/20 font-bold uppercase mb-1">{whale.time}</p>
                            <TrendingUp size={14} className="text-risk-low ml-auto" />
                        </div>
                    </div>
                ))}
            </div>

            <button className="mt-auto pt-4 text-xs font-bold text-neon-purple hover:underline text-center">View Whale Analytics</button>
        </GlassCard>
    )
}
