"use client"

import React from 'react'
import { Search, Bell, User, LayoutGrid } from 'lucide-react'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'

export const Topbar = () => {
    return (
        <header className="h-20 border-b border-white/[0.08] flex items-center justify-between px-8 bg-background/50 backdrop-blur-xl sticky top-0 z-40">
            <div className="flex-1 max-w-xl">
                <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-neon-blue transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Search wallet address, transaction hash, or protocol..."
                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl py-2.5 pl-12 pr-4 outline-none focus:border-neon-blue/50 focus:bg-white/[0.06] transition-all font-mono text-sm"
                    />
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-risk-critical/10 border border-risk-critical/20 animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-risk-critical shadow-[0_0_8px_#ff3c6e]" />
                    <span className="text-xs font-bold text-risk-critical uppercase tracking-wider">Critical Risk Detected</span>
                </div>

                <div className="relative cursor-pointer group">
                    <Button variant="ghost" size="sm" className="p-2 rounded-full relative">
                        <Bell size={22} className="text-white/60 group-hover:text-white transition-colors" />
                        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-neon-blue border-2 border-background rounded-full" />
                    </Button>
                </div>

                <div className="h-8 w-[1px] bg-white/[0.08]" />

                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end">
                        <span className="text-sm font-semibold">User Account</span>
                        <Badge label="PRO" level="INFO" className="mt-0.5" />
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 border border-white/10 flex items-center justify-center overflow-hidden">
                        <User size={20} className="text-neon-blue" />
                    </div>
                </div>
            </div>
        </header>
    )
}
