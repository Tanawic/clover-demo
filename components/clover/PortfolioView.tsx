'use client'

import Link from 'next/link'
import { TrendingUp, ExternalLink, Clock } from 'lucide-react'
import { MOCK_POOLS, fmtUSD } from '@/lib/clover'
import { useWallet, WalletPosition } from '@/lib/wallet-store'
import { cn } from '@/lib/utils'

function daysSince(ts: number) {
  return Math.max(1, Math.floor((Date.now() - ts) / 86_400_000))
}

// Sample net rate of the pool, not a forecast
function netApr(poolId: string) {
  return MOCK_POOLS.find((p) => p.id === poolId)?.netApr ?? 0
}

function PositionCard({ pos }: { pos: WalletPosition }) {
  const exit = useWallet((s) => s.exit)
  const days = daysSince(pos.depositedAt)
  const simYield = pos.depositedUSDC * netApr(pos.poolId) * (days / 365)
  const navPct = ((pos.currentNAV - pos.entryNAV) / pos.entryNAV) * 100
  const currentValue = pos.ccTokens * pos.currentNAV

  return (
    <div className="rounded-xl border overflow-hidden animate-fade-in"
      style={{ background: '#ffffff', borderColor: 'rgba(14,15,12,0.10)' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4"
        style={{ borderBottom: '1px solid rgba(14,15,12,0.06)' }}>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
            style={{ background: pos.color }}>
            {pos.asset.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold" style={{ color: '#0e0f0c' }}>{pos.pair}</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold"
                style={{
                  background: pos.type === 'CALL' ? 'rgba(249,115,22,0.12)' : 'rgba(59,130,246,0.12)',
                  color: pos.type === 'CALL' ? '#f97316' : '#3b82f6',
                }}>
                {pos.type}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: '#9ca3af' }}>
              <Clock className="h-3 w-3" />
              Deposited {days}d ago
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="font-mono font-bold text-lg" style={{ color: '#16a34a' }}>
            +{fmtUSD(simYield, 2)}
          </p>
          <p className="text-[10px]" style={{ color: '#9ca3af' }}>simulated yield</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="p-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
          {[
            { label: 'Deposited', value: fmtUSD(pos.depositedUSDC, 0), sub: null },
            { label: 'ccTokens', value: pos.ccTokens.toFixed(4), sub: `cc${pos.asset}` },
            { label: 'Entry NAV', value: fmtUSD(pos.entryNAV, 2), sub: 'per token' },
            {
              label: 'Current NAV', value: fmtUSD(pos.currentNAV, 2),
              sub: <span className="font-mono text-[10px]"
                style={{ color: navPct >= 0 ? '#16a34a' : '#dc2626' }}>
                {navPct >= 0 ? '+' : ''}{navPct.toFixed(2)}%
              </span>
            },
          ].map(({ label, value, sub }) => (
            <div key={label}>
              <p className="text-[10px] uppercase tracking-wide font-medium mb-1" style={{ color: '#9ca3af' }}>{label}</p>
              <p className="font-mono font-semibold text-base" style={{ color: '#0e0f0c' }}>{value}</p>
              {sub && <div className="text-[10px] mt-0.5" style={{ color: '#9ca3af' }}>{sub}</div>}
            </div>
          ))}
        </div>

        {/* Yield highlight */}
        <div className="rounded-xl p-4 mb-4"
          style={{ background: 'rgba(22,163,74,0.06)', border: '1px solid rgba(22,163,74,0.12)' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium" style={{ color: '#6b7280' }}>Simulated yield so far</p>
              <p className="font-mono font-bold text-2xl mt-1" style={{ color: '#16a34a' }}>
                +{fmtUSD(simYield, 2)}
              </p>
              <p className="text-xs mt-1" style={{ color: '#9ca3af' }}>
                Over {days}d · {fmtUSD(simYield / days, 2)}/day avg
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs" style={{ color: '#9ca3af' }}>At sample rate, 1 year</p>
              <p className="font-mono font-bold text-lg" style={{ color: '#16a34a' }}>
                +{fmtUSD(pos.depositedUSDC * netApr(pos.poolId), 2)}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button type="button" onClick={() => exit(pos.poolId)}
            className="flex-1 rounded-xl py-2.5 font-semibold text-sm transition-colors hover:bg-gray-100"
            style={{ border: '1px solid rgba(14,15,12,0.14)', color: '#374151' }}>
            Exit Position
          </button>
          <Link href="/pool"
            className="flex items-center justify-center gap-1.5 flex-1 rounded-xl py-2.5 font-semibold text-sm"
            style={{ background: '#0e0f0c', color: '#ffffff' }}>
            Add More <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export function PortfolioView() {
  const { isConnected, positions, demoBalances, hasDemoTokens, connect } = useWallet()

  const totalDeposited = positions.reduce((s, p) => s + p.depositedUSDC, 0)
  const totalYield = positions.reduce((p, pos) => {
    const days = daysSince(pos.depositedAt)
    return p + pos.depositedUSDC * netApr(pos.poolId) * (days / 365)
  }, 0)

  if (!isConnected) {
    return (
      <div className="rounded-xl border p-12 text-center"
        style={{ background: '#ffffff', borderColor: 'rgba(14,15,12,0.10)' }}>
        <div className="text-4xl mb-3">🍀</div>
        <h3 className="font-bold text-base mb-2" style={{ color: '#0e0f0c' }}>No wallet yet</h3>
        <p className="text-sm mb-4" style={{ color: '#6b7280' }}>Start the demo wallet to try a simulated position.</p>
        <button type="button" onClick={connect}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold text-sm"
          style={{ background: '#0e0f0c', color: '#ffffff' }}>
          Use demo wallet
        </button>
      </div>
    )
  }

  if (positions.length === 0) {
    return (
      <div className="rounded-xl border p-12 text-center"
        style={{ background: '#ffffff', borderColor: 'rgba(14,15,12,0.10)' }}>
        <div className="text-4xl mb-3">🍀</div>
        <h3 className="font-bold text-base mb-2" style={{ color: '#0e0f0c' }}>No positions yet</h3>
        <p className="text-sm mb-4" style={{ color: '#6b7280' }}>
          Deposit into a pool to open a simulated position.
        </p>
        <Link href="/pool"
          className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold text-sm"
          style={{ background: '#0e0f0c', color: '#ffffff' }}>
          Explore Pools →
        </Link>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold" style={{ color: '#0e0f0c' }}>Your Positions</h1>
          <p className="text-sm mt-0.5" style={{ color: '#6b7280' }}>
            {positions.length} active position{positions.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full px-4 py-2"
          style={{ background: 'rgba(22,163,74,0.1)', border: '1px solid rgba(22,163,74,0.2)' }}>
          <TrendingUp className="h-4 w-4" style={{ color: '#16a34a' }} />
          <span className="text-sm font-bold" style={{ color: '#16a34a' }}>
            +{fmtUSD(totalYield, 2)} simulated
          </span>
        </div>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total Deposited', value: fmtUSD(totalDeposited, 0), color: '#0e0f0c' },
          { label: 'USDC Remaining', value: fmtUSD(hasDemoTokens ? demoBalances.USDC : 0, 0), color: '#374151' },
          { label: 'Total Yield', value: `+${fmtUSD(totalYield, 2)}`, color: '#16a34a' },
          { label: 'Positions', value: `${positions.length}`, color: '#374151' },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-xl p-4"
            style={{ background: '#ffffff', border: '1px solid rgba(14,15,12,0.08)' }}>
            <p className="text-[10px] uppercase tracking-wide font-medium mb-1" style={{ color: '#9ca3af' }}>{label}</p>
            <p className="font-mono font-bold text-lg" style={{ color }}>{value}</p>
          </div>
        ))}
      </div>

      {/* Position cards */}
      <div className="space-y-4">
        {positions.map((pos) => <PositionCard key={pos.poolId} pos={pos} />)}
      </div>
    </div>
  )
}
