"use client"

import React, { useState } from 'react'
import { FileCode, Search, CheckCircle2, AlertTriangle, AlertOctagon, Zap, ShieldCheck } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export default function ContractsPage() {
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [analyzed, setAnalyzed] = useState(false)

    const handleAnalyze = () => {
        setIsAnalyzing(true)
        setTimeout(() => {
            setIsAnalyzing(false)
            setAnalyzed(true)
        }, 2000)
    }

    const checklist = [
        { label: 'Etherscan Verification', status: 'SUCCESS', message: 'Contract source code is verified.' },
        { label: 'Proxy Detection', status: 'WARNING', message: 'Proxy contract detected. Implementation can be changed.' },
        { label: 'Mint Function', status: 'CRITICAL', message: 'Minting capability found. Supply is not capped.' },
        { label: 'Pause Function', status: 'SUCCESS', message: 'No global pause function detected.' },
        { label: 'Ownership Renouncement', status: 'CRITICAL', message: 'Contract owner still has admin privileges.' },
    ]

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight">Contract Analyzer</h1>
                <p className="text-white/40 text-sm">Paste bytecode or contract address to run a deep vulnerability scan.</p>
            </div>

            <div className="max-w-4xl">
                <GlassCard className="p-8">
                    <div className="flex flex-col gap-6">
                        <div className="relative group">
                            <FileCode className="absolute left-4 top-4 text-white/20 group-focus-within:text-neon-blue transition-colors" size={24} />
                            <textarea
                                placeholder="Paste contract address or hex bytecode here..."
                                rows={4}
                                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl py-4 pl-14 pr-4 outline-none focus:border-neon-blue/50 transition-all font-mono text-sm resize-none"
                            />
                        </div>
                        <Button
                            size="lg"
                            className="w-full"
                            loading={isAnalyzing}
                            onClick={handleAnalyze}
                        >
                            Run Security Analysis
                        </Button>
                    </div>
                </GlassCard>
            </div>

            {analyzed && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in slide-in-from-bottom duration-500">
                    <div className="lg:col-span-8">
                        <GlassCard className="h-full">
                            <h3 className="text-white/40 text-xs font-bold uppercase tracking-wider mb-6">Internal Scan Results</h3>
                            <div className="space-y-4">
                                {checklist.map((item, i) => (
                                    <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                                        <div className="mt-1">
                                            {item.status === 'SUCCESS' ? <CheckCircle2 className="text-risk-low" /> :
                                                item.status === 'WARNING' ? <AlertTriangle className="text-risk-medium" /> :
                                                    <AlertOctagon className="text-risk-critical" />}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm mb-0.5">{item.label}</h4>
                                            <p className="text-xs text-white/40">{item.message}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </GlassCard>
                    </div>

                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <GlassCard className="flex flex-col items-center text-center py-10">
                            <div className="w-20 h-20 rounded-full border-4 border-risk-critical border-t-transparent animate-spin mb-6" style={{ animationDuration: '3s' }} />
                            <div className="absolute top-10 flex flex-col items-center justify-center">
                                <span className="text-3xl font-black text-risk-critical neon-glow">HIGH</span>
                                <span className="text-[10px] text-white/40 font-bold uppercase">Risk Level</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Likely Rug Pull Case</h3>
                            <p className="text-sm text-white/40 px-6 leading-relaxed">External functions detected that allow draining liquidity pools.</p>
                            <Button variant="danger" className="mt-8 w-full">Block This Address</Button>
                        </GlassCard>

                        <GlassCard>
                            <h4 className="text-white/40 font-bold uppercase text-xs tracking-widest mb-4">Bytecode Similarity</h4>
                            <div className="w-full h-4 bg-white/[0.04] rounded-full overflow-hidden border border-white/[0.08]">
                                <div className="h-full bg-risk-critical neon-glow" style={{ width: '84%' }} />
                            </div>
                            <p className="text-xs text-white/60 mt-2">84% match to known scam: <span className="text-risk-critical font-bold">"TigerPoolV2"</span></p>
                        </GlassCard>
                    </div>
                </div>
            )}
        </div>
    )
}
