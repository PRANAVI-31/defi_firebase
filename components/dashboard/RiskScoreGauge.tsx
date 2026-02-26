"use client"

import React from 'react'
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts'
import { GlassCard } from '../ui/GlassCard'

interface RiskScoreGaugeProps {
    score: number
}

export const RiskScoreGauge: React.FC<RiskScoreGaugeProps> = ({ score }) => {
    const data = [
        {
            name: 'Score',
            value: score,
            fill: score > 75 ? '#ff3c6e' : score > 50 ? '#ff8c42' : score > 25 ? '#ffd93d' : '#00ff88',
        },
    ]

    return (
        <GlassCard className="h-full flex flex-col items-center justify-center min-h-[300px]">
            <div className="w-full h-48 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart
                        cx="50%"
                        cy="50%"
                        innerRadius="70%"
                        outerRadius="100%"
                        barSize={12}
                        data={data}
                        startAngle={225}
                        endAngle={-45}
                    >
                        <PolarAngleAxis
                            type="number"
                            domain={[0, 100]}
                            angleAxisId={0}
                            tick={false}
                        />
                        <RadialBar
                            background={{ fill: 'rgba(255,255,255,0.05)' }}
                            dataKey="value"
                            cornerRadius={10}
                            isAnimationActive={true}
                        />
                    </RadialBarChart>
                </ResponsiveContainer>

                <div className="absolute inset-0 flex flex-col items-center justify-center mt-4">
                    <span className="text-4xl font-extrabold tracking-tighter neon-glow" style={{ color: data[0].fill }}>
                        {score}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Risk Score</span>
                </div>
            </div>

            <div className="mt-4 flex flex-col items-center">
                <h4 className="font-bold text-lg uppercase tracking-wider mb-1" style={{ color: data[0].fill }}>
                    {score > 75 ? 'Critical' : score > 50 ? 'High Risk' : score > 25 ? 'Moderate' : 'Low Risk'}
                </h4>
                <p className="text-xs text-white/40 text-center max-w-[200px]">
                    Based on 24h liquidity, whale movements, and contract audits.
                </p>
            </div>
        </GlassCard>
    )
}
