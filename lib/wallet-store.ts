'use client'
import { create } from 'zustand'

export interface DemoBalances {
  USDC: number
  xNVDA: number
  xTSLA: number
  xAAPL: number
  xETH: number
}

export interface WalletPosition {
  poolId: string
  asset: string
  pair: string
  type: 'CALL' | 'PUT'
  depositedUSDC: number
  ccTokens: number
  entryNAV: number
  currentNAV: number
  color: string
  depositedAt: number
}

interface WalletStore {
  address: string | null
  isConnected: boolean
  hasDemoTokens: boolean
  demoBalances: DemoBalances
  positions: WalletPosition[]
  walkthroughStep: number  // 0 = show first step, -1 = dismissed

  connect: () => void
  disconnect: () => void
  claimDemoTokens: () => void
  deposit: (
    poolId: string,
    asset: string,
    pair: string,
    type: 'CALL' | 'PUT',
    amountUSDC: number,
    nav: number,
    color: string,
  ) => boolean
  nextWalkthroughStep: () => void
  dismissWalkthrough: () => void
  exit: (poolId: string) => void
}

const DEMO_BALANCES: DemoBalances = {
  USDC: 10_000,
  xNVDA: 5,
  xTSLA: 20,
  xAAPL: 15,
  xETH: 2.5,
}

export const useWallet = create<WalletStore>((set, get) => ({
  address: null,
  isConnected: false,
  hasDemoTokens: false,
  demoBalances: { USDC: 0, xNVDA: 0, xTSLA: 0, xAAPL: 0, xETH: 0 },
  positions: [],
  walkthroughStep: 0,

  exit: (poolId) => {
    const { positions, demoBalances } = get()
    const p = positions.find((x) => x.poolId === poolId)
    if (!p) return
    set({
      positions: positions.filter((x) => x.poolId !== poolId),
      demoBalances: { ...demoBalances, USDC: demoBalances.USDC + p.ccTokens * p.currentNAV },
    })
  },

  // Always a simulated wallet: this demo never talks to a browser wallet.
  connect: () =>
    set({ address: 'demo-wallet', isConnected: true, walkthroughStep: get().walkthroughStep === -1 ? -1 : 1 }),

  disconnect: () =>
    set({
      address: null,
      isConnected: false,
      hasDemoTokens: false,
      demoBalances: { USDC: 0, xNVDA: 0, xTSLA: 0, xAAPL: 0, xETH: 0 },
      positions: [],
      walkthroughStep: -1,
    }),

  claimDemoTokens: () =>
    set({
      hasDemoTokens: true,
      demoBalances: DEMO_BALANCES,
      walkthroughStep: get().walkthroughStep === -1 ? -1 : 2,
    }),

  deposit: (poolId, asset, pair, type, amountUSDC, nav, color) => {
    const { demoBalances, positions, walkthroughStep } = get()
    if (demoBalances.USDC < amountUSDC) return false

    const ccTokens = amountUSDC / nav
    const existing = positions.find((p) => p.poolId === poolId)

    if (existing) {
      set({
        demoBalances: { ...demoBalances, USDC: demoBalances.USDC - amountUSDC },
        positions: positions.map((p) =>
          p.poolId === poolId
            ? {
                ...p,
                depositedUSDC: p.depositedUSDC + amountUSDC,
                ccTokens: p.ccTokens + ccTokens,
              }
            : p,
        ),
        walkthroughStep: walkthroughStep === -1 ? -1 : 4,
      })
    } else {
      set({
        demoBalances: { ...demoBalances, USDC: demoBalances.USDC - amountUSDC },
        positions: [
          ...positions,
          {
            poolId,
            asset,
            pair,
            type,
            depositedUSDC: amountUSDC,
            ccTokens,
            entryNAV: nav,
            currentNAV: nav,
            color,
            depositedAt: Date.now(),
          },
        ],
        walkthroughStep: walkthroughStep === -1 ? -1 : 4,
      })
    }
    return true
  },

  nextWalkthroughStep: () =>
    set((s) => ({ walkthroughStep: s.walkthroughStep + 1 })),

  dismissWalkthrough: () => set({ walkthroughStep: -1 }),
}))
