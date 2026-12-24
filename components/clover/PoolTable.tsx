'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { CloverPool, fmtApr, fmtUSD, fmtCompact, MOCK_POOLS } from '@/lib/clover'
import { DepositPanel } from './DepositPanel'
import { cn } from '@/lib/utils'

export function PoolTable() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const filtered = MOCK_POOLS

  function toggleSelect(id: string) {
    setSelectedId((prev) => (prev === id ? null : id))
  }

  return (
    <div>
      {/* Pool count */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs" style={{ color: '#9ca3af' }}>
          {filtered.length} pools
        </span>
      </div>

      {/* Table */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ border: '1px solid rgba(14,15,12,0.10)' }}
      >
        {/* Header — hidden on mobile, shown on sm+ */}
        <div
          className="hidden sm:grid sm:grid-cols-[1fr_72px_88px_88px_88px_80px_96px] gap-3 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider"
          style={{
            background: '#f7f8f7',
            color: '#9ca3af',
            borderBottom: '1px solid rgba(14,15,12,0.08)',
          }}
        >
          <span>Asset</span>
          <span>Type</span>
          <span>Strike</span>
          <span>Spot</span>
          <span>Liquidity</span>
          <span>APR</span>
          <span>Utilization</span>
        </div>

        {/* Rows */}
        <div className="divide-y divide-black/[0.06]">
          {filtered.map((pool) => {
            const isSelected = selectedId === pool.id
            const utilPct = Math.round((pool.poolUsed / pool.poolCap) * 100)
            const accentColor = pool.type === 'CALL' ? '#f97316' : '#3b82f6'

            return (
              <div key={pool.id}>
                {/* Pool row — mobile: 3-col, desktop: 7-col */}
                <button
                  type="button"
                  onClick={() => toggleSelect(pool.id)}
                  className={cn(
                    'w-full text-left transition-colors items-center',
                    // Mobile layout: flex row
                    'flex items-center gap-3 px-4 py-4',
                    // Desktop layout: grid
                    'sm:grid sm:grid-cols-[1fr_72px_88px_88px_88px_80px_96px] sm:gap-3 sm:py-3.5',
                    isSelected ? '' : 'hover:bg-black/[0.02]'
                  )}
                  style={
                    isSelected
                      ? {
                          background: 'rgba(22,163,74,0.04)',
                          borderLeft: '3px solid #16a34a',
                          paddingLeft: 'calc(1rem - 3px)',
                        }
                      : {}
                  }
                >
                  {/* Asset (always shown) */}
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div
                      className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{ background: pool.color }}
                    >
                      {pool.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm truncate" style={{ color: '#0e0f0c' }}>
                        {pool.pair}
                      </p>
                      <p className="text-[10px]" style={{ color: '#9ca3af' }}>
                        {pool.daysToExpiry}d expiry
                        {/* On mobile show type badge inline */}
                        <span className="sm:hidden ml-1.5">
                          <span
                            className="px-1 py-0.5 rounded text-[10px] font-bold"
                            style={{
                              background: pool.type === 'CALL' ? 'rgba(249,115,22,0.12)' : 'rgba(59,130,246,0.12)',
                              color: accentColor,
                            }}
                          >
                            {pool.type}
                          </span>
                        </span>
                      </p>
                    </div>
                    <ChevronRight
                      className={cn(
                        'h-3.5 w-3.5 flex-shrink-0 transition-transform sm:hidden',
                        isSelected ? 'rotate-90' : ''
                      )}
                      style={{ color: '#9ca3af' }}
                    />
                  </div>

                  {/* Mobile: APR + util on the right */}
                  <div className="sm:hidden text-right flex-shrink-0">
                    <p className="font-mono font-bold text-sm" style={{ color: '#16a34a' }}>
                      {fmtApr(pool.apr)}
                    </p>
                    <p className="text-[10px]" style={{ color: '#9ca3af' }}>{utilPct}% full</p>
                  </div>

                  {/* Desktop-only columns */}
                  {/* Type badge */}
                  <div className="hidden sm:block">
                    <span
                      className="px-1.5 py-0.5 rounded text-[10px] font-bold"
                      style={{
                        background:
                          pool.type === 'CALL'
                            ? 'rgba(249,115,22,0.12)'
                            : 'rgba(59,130,246,0.12)',
                        color: accentColor,
                      }}
                    >
                      {pool.type}
                    </span>
                  </div>

                  {/* Strike */}
                  <span className="hidden sm:block font-mono text-sm" style={{ color: '#374151' }}>
                    {fmtUSD(pool.strike)}
                  </span>

                  {/* Spot */}
                  <span className="hidden sm:block font-mono text-sm" style={{ color: '#374151' }}>
                    {fmtUSD(pool.spotPrice)}
                  </span>

                  {/* Liquidity */}
                  <div className="hidden sm:block">
                    <p className="font-mono text-sm" style={{ color: '#374151' }}>
                      {fmtCompact(pool.poolUsed)}
                    </p>
                    <p className="text-[10px]" style={{ color: '#9ca3af' }}>
                      cap {fmtCompact(pool.poolCap)}
                    </p>
                  </div>

                  {/* APR (desktop) */}
                  <span className="hidden sm:block font-mono font-bold text-sm" style={{ color: '#16a34a' }}>
                    {fmtApr(pool.apr)}
                  </span>

                  {/* Utilization bar (desktop) */}
                  <div className="hidden sm:flex items-center gap-2">
                    <div
                      className="flex-1 h-1.5 rounded-full overflow-hidden"
                      style={{ background: 'rgba(14,15,12,0.08)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${utilPct}%`, background: accentColor }}
                      />
                    </div>
                    <span className="text-[10px] font-mono flex-shrink-0" style={{ color: '#9ca3af' }}>
                      {utilPct}%
                    </span>
                  </div>
                </button>

                {/* Inline expanded deposit panel */}
                {isSelected && (
                  <div
                    className="px-4 pb-4 animate-fade-in"
                    style={{ background: 'rgba(22,163,74,0.02)' }}
                  >
                    <DepositPanel
                      pool={pool}
                      onClose={() => setSelectedId(null)}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
