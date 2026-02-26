export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export interface WalletWithRisk {
    id: string
    address: string
    label?: string
    riskScore: {
        overallScore: number
        level: RiskLevel
        liquidityRisk: number
        whaleActivityRisk: number
        contractRisk: number
        txPatternRisk: number
        computedAt: string
    } | null
    transactionCount: number
    lastActivity: string | null
}

export interface TransactionRow {
    id: string
    txHash: string
    from: string
    to: string
    value: number
    gasUsed?: number
    tokenSymbol?: string
    isSuspicious: boolean
    riskFlags: string[]
    timestamp: string
}

export interface AlertItem {
    id: string
    type: 'WHALE_MOVEMENT' | 'RUG_PULL' | 'SUSPICIOUS_TX' | 'LIQUIDITY_CHANGE' | 'CONTRACT_RISK' | 'SCAM_DETECTED'
    severity: RiskLevel
    message: string
    isRead: boolean
    metadata?: Record<string, unknown>
    createdAt: string
}

export interface ContractAnalysis {
    address: string
    isVerified: boolean
    isProxy: boolean
    hasMintFunction: boolean
    hasPauseFunction: boolean
    ownershipRenounced: boolean
    bytecodeSimilarity: number
    riskLevel: RiskLevel
    flags: string[]
}

export interface ProtocolScanResult {
    id: string
    name: string
    tvl: number
    tvl24hChange: number
    auditStatus: 'AUDITED' | 'UNAUDITED' | 'FLAGGED'
    hasAdminKey: boolean
    rugPullScore: number
    liquidityHistory: { timestamp: string; value: number }[]
}

export interface WebSocketEvents {
    new_transaction: { walletId: string; tx: TransactionRow }
    risk_updated: { walletId: string; newScore: number; delta: number; level: RiskLevel }
    whale_alert: { address: string; amount: number; token: string; percentage: number }
    rug_pull_detected: { protocol: string; tvlDrop: number }
    new_alert: { alert: AlertItem }
}
