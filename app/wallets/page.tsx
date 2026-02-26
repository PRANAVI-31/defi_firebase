"use client"

import React, { useState } from 'react'
import { Plus, Search, ExternalLink, Trash2, Edit2, Shield } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

const mockWallets = [
    { id: '1', address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', label: 'Treasury Wallet', risk: 'LOW', balance: '1,240.5 ETH', lastActive: '2m ago' },
    { id: '2', address: '0x1234567890abcdef1234567890abcdef12345678', label: 'Whale Monitor', risk: 'HIGH', balance: '50,000,000 USDT', lastActive: '15m ago' },
    { id: '3', address: '0xabcdef1234567890abcdef1234567890abcdef12', label: 'DEX LP Pool', risk: 'MEDIUM', balance: '2.4M USDC', lastActive: '1h ago' },
]

export default function WalletsPage() {
    const [searchTerm, setSearchTerm] = useState('')

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight">Monitored Wallets</h1>
                    <p className="text-white/40 text-sm">Track real-time transactions and risk scores for your watchlist.</p>
                </div>
                <Button className="gap-2">
                    <Plus size={20} />
                    Add Wallet
                </Button>
            </div>

            <GlassCard className="p-4">
                <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-neon-blue transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Search by address or label..."
                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl py-2.5 pl-12 pr-4 outline-none focus:border-neon-blue/50 transition-all text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockWallets.map((wallet) => (
                    <GlassCard key={wallet.id} className="flex flex-col gap-6 group">
                        <div className="flex items-start justify-between">
                            <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-neon-blue">
                                <Shield size={24} />
                            </div>
                            <div className="flex gap-1">
                                <Button variant="ghost" size="sm" className="p-2 text-white/20 hover:text-white">
                                    <Edit2 size={16} />
                                </Button>
                                <Button variant="ghost" size="sm" className="p-2 text-white/20 hover:text-risk-critical">
                                    <Trash2 size={16} />
                                </Button>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold mb-1">{wallet.label}</h3>
                            <p className="font-mono text-xs text-white/40 flex items-center gap-2">
                                {wallet.address.slice(0, 10)}...{wallet.address.slice(-8)}
                                <ExternalLink size={12} className="cursor-pointer hover:text-neon-blue" />
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Risk Level</span>
                                <Badge label={wallet.risk} level={wallet.risk as any} />
                            </div>
                            <div className="flex flex-col gap-1 text-right">
                                <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Balance</span>
                                <span className="text-sm font-bold text-white">{wallet.balance}</span>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                            <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Last Activity</span>
                            <span className="text-xs text-neon-green">{wallet.lastActive}</span>
                        </div>

                        <Button variant="outline" size="sm" className="w-full mt-2">View History</Button>
                    </GlassCard>
                ))}
            </div>
        </div>
    )
}
