"use client"

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { Mail, ArrowRight, ShieldCheck, Wallet } from 'lucide-react'
import { generateFakeAddress } from '@/lib/utils'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [mockLoading, setMockLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            // Trim whitespace from email
            const cleanEmail = email.trim();
            if (!cleanEmail) {
                setError('Please enter a valid email address.');
                setLoading(false);
                return;
            }

            // Firebase Auth Integration
            const { auth } = await import('@/lib/firebase')
            const { signInWithEmailAndPassword, createUserWithEmailAndPassword } = await import('firebase/auth')

            let userCredential;
            try {
                // Try to login
                userCredential = await signInWithEmailAndPassword(auth, cleanEmail, 'password123')
            } catch (err: any) {
                // Modern Firebase returns 'auth/invalid-credential' for non-existent users too
                // We also check for 'auth/invalid-email' to provide a better UI message
                if (err.code === 'auth/invalid-email') {
                    throw new Error('The email address is badly formatted.');
                }

                if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
                    try {
                        userCredential = await createUserWithEmailAndPassword(auth, cleanEmail, 'password123')
                    } catch (regErr: any) {
                        // If it's auth/email-already-in-use, it means the password was actually wrong
                        if (regErr.code === 'auth/email-already-in-use') {
                            throw new Error('Invalid credentials. Please check your password.')
                        }
                        throw regErr
                    }
                } else {
                    throw err
                }
            }

            const user = userCredential.user
            const token = await user.getIdToken()

            // Save info as expected by the rest of the app
            localStorage.setItem('token', token)
            localStorage.setItem('user', JSON.stringify({
                id: user.uid,
                email: user.email,
                lastLogin: new Date()
            }))

            router.push('/dashboard')
        } catch (err: any) {
            setError(err.message || 'Failed to login with Firebase')
            console.error('Firebase Auth Error:', err)
        } finally {
            setLoading(false)
        }
    }

    const handleMockWalletLogin = async () => {
        setMockLoading(true)
        setError('')

        try {
            const { auth } = await import('@/lib/firebase')
            const { signInAnonymously } = await import('firebase/auth')

            const userCredential = await signInAnonymously(auth)
            const user = userCredential.user
            const token = await user.getIdToken()
            const fakeAddress = generateFakeAddress()

            localStorage.setItem('token', token)
            localStorage.setItem('user', JSON.stringify({
                id: user.uid,
                email: 'anonymous@defi.monitor',
                walletAddress: fakeAddress,
                lastLogin: new Date()
            }))
            localStorage.setItem('isMockWallet', 'true')

            router.push('/dashboard')
        } catch (err: any) {
            setError(err.message || 'Failed to connect mock wallet')
        } finally {
            setMockLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-black p-6 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-risk-critical/5 blur-[120px] rounded-full" />

            <GlassCard className="w-full max-w-md p-8 relative z-10 border-white/[0.08]">
                <div className="flex flex-col items-center mb-8 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-neon-blue mb-4 shadow-[0_0_20px_rgba(0,180,255,0.2)]">
                        <ShieldCheck size={32} />
                    </div>
                    <h1 className="text-2xl font-black tracking-tight mb-2">Login to DeFi Monitor</h1>
                    <p className="text-white/40 text-sm italic">"Your security is our gravity."</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1">
                            Email Address
                        </label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-neon-blue transition-colors" size={18} />
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@example.com"
                                required
                                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl py-3 pl-12 pr-4 outline-none focus:border-neon-blue/50 transition-all text-sm"
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="text-risk-critical text-xs font-bold text-center bg-risk-critical/10 p-2 rounded-lg border border-risk-critical/20">
                            {error}
                        </p>
                    )}

                    <div className="space-y-3">
                        <Button
                            type="submit"
                            loading={loading}
                            className="w-full flex items-center justify-center gap-2 group"
                        >
                            Continue with Email <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Button>

                        <Button
                            type="button"
                            onClick={async () => {
                                setEmail('demo@defi.monitor')
                                // Small delay to show the email being filled
                                await new Promise(r => setTimeout(r, 400))
                                const fakeEvent = { preventDefault: () => { } } as any
                                handleLogin(fakeEvent)
                            }}
                            variant="secondary"
                            className="w-full flex items-center justify-center gap-2 border-white/5 bg-white/5 hover:bg-white/10 transition-all"
                        >
                            <ShieldCheck size={18} className="text-neon-purple" />
                            Try Demo Account
                        </Button>

                        <div className="relative py-4">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-white/10"></span>
                            </div>
                            <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-[0.2em]">
                                <span className="bg-black px-4 text-white/20">or</span>
                            </div>
                        </div>

                        <Button
                            type="button"
                            onClick={handleMockWalletLogin}
                            loading={mockLoading}
                            variant="outline"
                            className="w-full flex items-center justify-center gap-2 border-neon-blue/30 hover:border-neon-blue/60 text-neon-blue hover:bg-neon-blue/5 shadow-[0_0_15px_rgba(0,180,255,0.1)] hover:shadow-[0_0_20px_rgba(0,180,255,0.2)] transition-all animate-pulse-subtle"
                        >
                            <Wallet size={18} />
                            Connect Mock Wallet
                        </Button>
                    </div>
                </form>

                <div className="mt-8 pt-6 border-t border-white/[0.08] text-center">
                    <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.15em]">
                        Seed Access: demo@defi.monitor / password123
                    </p>
                </div>
            </GlassCard>
        </div>
    )
}

