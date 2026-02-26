"use client"

import React from 'react'
import {
    Users,
    TrendingUp,
    ShieldCheck,
    DollarSign,
    AlertTriangle,
    Activity,
    Zap,
    Wallet as WalletIcon,
    Key,
    X
} from 'lucide-react'
import { KPICard } from '@/components/dashboard/KPICard'
import { RiskScoreGauge } from '@/components/dashboard/RiskScoreGauge'
import { ActivityHeatmap } from '@/components/dashboard/ActivityHeatmap'
import { ProtocolExposure } from '@/components/dashboard/ProtocolExposure'
import { TransactionTable } from '@/components/dashboard/TransactionTable'
import { GasAnalytics } from '@/components/dashboard/GasAnalytics'
import { WhaleAlerts } from '@/components/dashboard/WhaleAlerts'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { useInterval } from '@/hooks/useInterval'
import { generateFakeAddress } from '@/lib/utils'

export default function DashboardPage() {
    const [user, setUser] = React.useState<any>(null)
    const [showWalletPrompt, setShowWalletPrompt] = React.useState(false)
    const [showInactivityAlert, setShowInactivityAlert] = React.useState(false)
    const [transactions, setTransactions] = React.useState<any[]>([])
    const [isConnecting, setIsConnecting] = React.useState(false)
    const [showSuccess, setShowSuccess] = React.useState(false)

    React.useEffect(() => {
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser)
            setUser(parsedUser)

            // Show wallet prompt if missing address
            if (!parsedUser.walletAddress) {
                setShowWalletPrompt(true)
            }

            // Check for inactivity (simulated > 30 days)
            if (parsedUser.lastLogin) {
                const lastLoginDate = new Date(parsedUser.lastLogin)
                const thirtyDaysAgo = new Date()
                thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

                if (lastLoginDate < thirtyDaysAgo) {
                    setShowInactivityAlert(true)
                }

                if (parsedUser.email?.includes('demo')) {
                    setShowInactivityAlert(true)
                }
            }
        }
    }, [])

    const handleConnectWallet = async () => {
        setIsConnecting(true)
        try {
            const { db } = await import('@/lib/firebase')
            const { doc, updateDoc } = await import('firebase/firestore')

            const fakeAddress = generateFakeAddress()

            if (user?.id) {
                // Update Firestore
                const userRef = doc(db, 'users', user.id)
                await updateDoc(userRef, {
                    walletAddress: fakeAddress
                }).catch(async (err) => {
                    // If document doesn't exist, we might need setDoc, but for this demo update is fine
                    console.warn('Firestore update failed, possibly missing doc:', err)
                })

                // Update local state
                const updatedUser = { ...user, walletAddress: fakeAddress }
                setUser(updatedUser)
                localStorage.setItem('user', JSON.stringify(updatedUser))
                setShowWalletPrompt(false)
                setShowSuccess(true)
                setTimeout(() => setShowSuccess(false), 3000)
            }
        } catch (err) {
            console.error('Error connecting wallet via Firebase:', err)
        } finally {
            setIsConnecting(false)
        }
    }

    // Simulate incoming transactions
    useInterval(() => {
        const newTx = {
            hash: `${generateFakeAddress().slice(0, 6)}...${generateFakeAddress().slice(-4)}`,
            from: `${generateFakeAddress().slice(0, 5)}...${generateFakeAddress().slice(-3)}`,
            to: `${generateFakeAddress().slice(0, 5)}...${generateFakeAddress().slice(-3)}`,
            value: `${(Math.random() * 10).toFixed(2)} ETH`,
            risk: Math.random() > 0.8 ? 'CRITICAL' : Math.random() > 0.5 ? 'HIGH' : 'MEDIUM',
            score: Math.floor(Math.random() * 60) + 40,
            time: 'Just now'
        }
        setTransactions(prev => [newTx, ...prev.slice(0, 5)])
    }, 8000)

    return (
        <div className="space-y-8 animate-in fade-in duration-700 relative">
            {/* Success Overlay */}
            {showSuccess && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-md animate-in fade-in duration-300">
                    <div className="bg-surface border border-neon-blue/20 p-12 rounded-3xl flex flex-col items-center gap-6 shadow-[0_0_50px_rgba(0,207,255,0.2)] animate-in zoom-in-95 duration-500">
                        <div className="w-24 h-24 rounded-full bg-neon-blue/20 flex items-center justify-center text-neon-blue animate-bounce">
                            <ShieldCheck size={48} />
                        </div>
                        <div className="text-center">
                            <h2 className="text-3xl font-black mb-2">Wallet Connected</h2>
                            <p className="text-white/40 font-mono text-sm">{user?.walletAddress}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Inactivity Alert */}
            {showInactivityAlert && (
                <div className="bg-risk-critical/10 border border-risk-critical/20 p-4 rounded-2xl flex items-center justify-between gap-4 animate-in slide-in-from-top-4 duration-500">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-risk-critical/20 flex items-center justify-center text-risk-critical">
                            <Key size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-black text-white">Security Recommendation</p>
                            <p className="text-xs text-white/60">It's been a while! We recommend backing up your private keys and verifying your alert settings.</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowInactivityAlert(false)}
                        className="text-white/20 hover:text-white transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>
            )}

            {/* Wallet Setup Prompt */}
            {showWalletPrompt && (
                <GlassCard className="bg-neon-blue/5 border-neon-blue/20 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4 text-left">
                        <div className="w-12 h-12 rounded-2xl bg-neon-blue/20 flex items-center justify-center text-neon-blue">
                            <WalletIcon size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Incomplete Profile</h3>
                            <p className="text-sm text-white/40">Connect your wallet to enable real-time risk monitoring for your assets.</p>
                        </div>
                    </div>
                    <div className="flex gap-3 shrink-0">
                        <Button variant="ghost" className="text-xs" onClick={() => setShowWalletPrompt(false)}>Later</Button>
                        <Button
                            className="text-xs shadow-[0_0_15px_rgba(0,180,255,0.3)]"
                            onClick={handleConnectWallet}
                            loading={isConnecting}
                        >
                            Connect Wallet
                        </Button>
                    </div>
                </GlassCard>
            )}

            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-extrabold tracking-tight">System Overview</h1>
                <p className="text-white/40 text-sm">Real-time risk monitoring across all monitored wallets and protocols.</p>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="Total Value Monitored"
                    value="$12.4M"
                    change={2.4}
                    icon={DollarSign}
                    color="text-neon-blue"
                />
                <KPICard
                    title="Active Wallets"
                    value="42"
                    change={12}
                    icon={Activity}
                    color="text-neon-green"
                />
                <KPICard
                    title="Critical Alerts Today"
                    value="3"
                    change={-15}
                    icon={AlertTriangle}
                    color="text-risk-critical"
                />
                <KPICard
                    title="Avg. Risk Score"
                    value="34"
                    change={5}
                    icon={Zap}
                    color="text-neon-yellow"
                />
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left Column - Large Widgets */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <RiskScoreGauge score={68} />
                        <ActivityHeatmap />
                    </div>
                    <TransactionTable data={transactions.length > 0 ? transactions : undefined} />
                </div>

                {/* Right Column - Secondary Widgets */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <ProtocolExposure />
                    <WhaleAlerts />
                    <GasAnalytics />
                </div>
            </div>
        </div>
    )
}

