"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    LayoutDashboard,
    Wallet,
    Shield,
    FileCode,
    Bell,
    BarChart2,
    Settings,
    ChevronLeft,
    ChevronRight,
    LogOut,
    ArrowRight
} from 'lucide-react'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { name: 'Wallets', icon: Wallet, href: '/wallets' },
    { name: 'Protocols', icon: Shield, href: '/protocols' },
    { name: 'Contracts', icon: FileCode, href: '/contracts' },
    { name: 'Alerts', icon: Bell, href: '/alerts', badge: 3 },
    { name: 'Analytics', icon: BarChart2, href: '/analytics' },
    { name: 'Admin', icon: Settings, href: '/admin', adminOnly: true },
]

export const Sidebar = ({ userRole = 'USER' }) => {
    const [collapsed, setCollapsed] = useState(false)
    const [address, setAddress] = useState<string | null>(null)
    const pathname = usePathname()

    React.useEffect(() => {
        const updateAddress = () => {
            const storedUser = localStorage.getItem('user')
            if (storedUser) {
                const parsed = JSON.parse(storedUser)
                setAddress(parsed.walletAddress || null)
            }
        }

        updateAddress()
        // Listen for storage events to update across tabs/actions
        window.addEventListener('storage', updateAddress)
        // Also a small interval for local changes that don't trigger'storage' event in same tab
        const interval = setInterval(updateAddress, 2000)

        return () => {
            window.removeEventListener('storage', updateAddress)
            clearInterval(interval)
        }
    }, [])

    return (
        <aside
            className={cn(
                "h-screen glass-card rounded-none border-y-0 border-l-0 flex flex-col transition-all duration-300",
                collapsed ? "w-20" : "w-64"
            )}
        >
            <div className="p-6 flex items-center justify-between">
                {!collapsed && (
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-neon-blue animate-neon-pulse shadow-[0_0_15px_#00cfff]" />
                        <span className="font-bold text-xl tracking-tight neon-glow text-neon-blue">DEFI RISK</span>
                    </div>
                )}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] transition-colors"
                >
                    {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2">
                {navItems.map((item) => {
                    if (item.adminOnly && userRole !== 'ADMIN') return null

                    const isActive = pathname === item.href

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group relative",
                                isActive
                                    ? "bg-neon-blue/10 text-neon-blue border border-neon-blue/20"
                                    : "text-white/60 hover:text-white hover:bg-white/[0.04]"
                            )}
                        >
                            <item.icon size={22} className={cn(isActive && "neon-glow")} />
                            {!collapsed && <span className="font-medium">{item.name}</span>}
                            {!collapsed && item.badge && (
                                <span className="absolute right-4 bg-risk-critical text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                                    {item.badge}
                                </span>
                            )}
                            {collapsed && (
                                <div className="absolute left-full ml-2 px-2 py-1 bg-surface border border-white/10 rounded-md text-sm opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                                    {item.name}
                                </div>
                            )}
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 border-t border-white/[0.08]">
                <div className={cn(
                    "flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] transition-all",
                    collapsed ? "justify-center" : "justify-between",
                    !address && !collapsed && "border border-neon-blue/20 bg-neon-blue/5"
                )}>
                    {!collapsed && (
                        <div className="flex flex-col min-w-0">
                            <span className="text-[10px] text-white/40 uppercase font-bold tracking-wider">
                                {address ? 'Connected' : 'Wallet'}
                            </span>
                            <span className={cn(
                                "text-xs font-mono truncate",
                                address ? "text-neon-green" : "text-neon-blue animate-pulse"
                            )}>
                                {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Not Connected'}
                            </span>
                        </div>
                    )}

                    {address ? (
                        <button
                            className="text-white/40 hover:text-risk-critical transition-colors p-1"
                            onClick={() => {
                                localStorage.removeItem('user')
                                localStorage.removeItem('token')
                                window.location.reload()
                            }}
                        >
                            <LogOut size={18} />
                        </button>
                    ) : (
                        !collapsed && (
                            <Link href="/login" className="text-neon-blue hover:text-white transition-colors">
                                <ArrowRight size={18} />
                            </Link>
                        )
                    )}
                </div>
            </div>
        </aside>
    )
}
