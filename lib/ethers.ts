import { ethers } from 'ethers'

const RPC_URL = process.env.ALCHEMY_RPC_URL

export const getProvider = () => {
    if (!RPC_URL) {
        throw new Error('ALCHEMY_RPC_URL is not defined')
    }
    return new ethers.JsonRpcProvider(RPC_URL)
}

export const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export const verifyMessage = (message: string, signature: string) => {
    try {
        return ethers.verifyMessage(message, signature)
    } catch (error) {
        console.error('Error verifying message:', error)
        return null
    }
}
