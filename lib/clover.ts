// Clover Protocol — types and mock data

export type PoolType = 'CALL' | 'PUT'

export interface CloverPool {
  id: string
  asset: string
  pair: string
  type: PoolType
  strike: number
  spotPrice: number
  minPrice: number
  maxPrice: number
  apr: number       // decimal e.g. 0.184
  lvrEst: number    // decimal e.g. 0.112
  netApr: number    // decimal e.g. 0.072
  poolCap: number   // USD
  poolUsed: number  // USD
  daysToExpiry: number
  bandWidth: number // decimal e.g. 0.48
  weeklyPremiumPct: number // decimal e.g. 0.0035
  initials: string
  color: string
}

export interface UserPosition {
  poolId: string
  depositedUsdc: number
  ccTokens: number
  entryNAV: number
  currentNAV: number
  earnedYield: number
  daysHeld: number
}

// Mock pools
export const MOCK_POOLS: CloverPool[] = [
  {
    id: 'nvda-usdc-call',
    asset: 'NVDA',
    pair: 'NVDA/USDC',
    type: 'CALL',
    strike: 900,
    spotPrice: 820,
    minPrice: 700,
    maxPrice: 980,
    apr: 0.184,
    lvrEst: 0.112,
    netApr: 0.072,
    poolCap: 30_000,
    poolUsed: 5_400,
    daysToExpiry: 21,
    bandWidth: 0.48,
    weeklyPremiumPct: 0.0035,
    initials: 'NV',
    color: '#76b900',
  },
  {
    id: 'tsla-usdc-call',
    asset: 'TSLA',
    pair: 'TSLA/USDC',
    type: 'CALL',
    strike: 310,
    spotPrice: 285,
    minPrice: 240,
    maxPrice: 340,
    apr: 0.053,
    lvrEst: 0.038,
    netApr: 0.015,
    poolCap: 20_000,
    poolUsed: 8_200,
    daysToExpiry: 14,
    bandWidth: 0.38,
    weeklyPremiumPct: 0.001,
    initials: 'TS',
    color: '#cc2929',
  },
  {
    id: 'aapl-usdc-call',
    asset: 'AAPL',
    pair: 'AAPL/USDC',
    type: 'CALL',
    strike: 230,
    spotPrice: 210,
    minPrice: 180,
    maxPrice: 250,
    apr: 0.124,
    lvrEst: 0.075,
    netApr: 0.049,
    poolCap: 50_000,
    poolUsed: 22_100,
    daysToExpiry: 7,
    bandWidth: 0.33,
    weeklyPremiumPct: 0.0024,
    initials: 'AP',
    color: '#555555',
  },
  {
    id: 'cceth-usdc-call',
    asset: 'ETH',
    pair: 'ccETH/USDC',
    type: 'CALL',
    strike: 2200,
    spotPrice: 1980,
    minPrice: 1700,
    maxPrice: 2400,
    apr: 0.214,
    lvrEst: 0.145,
    netApr: 0.069,
    poolCap: 100_000,
    poolUsed: 41_500,
    daysToExpiry: 6,
    bandWidth: 0.52,
    weeklyPremiumPct: 0.0041,
    initials: 'ET',
    color: '#627eea',
  },
]

// Mock user position
export const MOCK_POSITION: UserPosition = {
  poolId: 'nvda-usdc-call',
  depositedUsdc: 5_000,
  ccTokens: 5.882,
  entryNAV: 850,
  currentNAV: 857.23,
  earnedYield: 42.5,
  daysHeld: 18,
}

// Helper: format USD
export function fmtUSD(n: number, decimals = 0): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n)
}

// Helper: format compact (e.g. $5.4k)
export function fmtCompact(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}k`
  return `$${n.toFixed(0)}`
}

// Helper: format APR as percentage string
export function fmtApr(n: number): string {
  return `${(n * 100).toFixed(1)}%`
}
