'use client'

import { useState } from 'react'
import { X, AlertTriangle, Zap, CheckCircle2 } from 'lucide-react'
import { CloverPool, fmtUSD, fmtApr, fmtCompact } from '@/lib/clover'
import { useWallet } from '@/lib/wallet-store'
import { PriceRangeViz } from './PriceRangeViz'
import { Tooltip } from './Tooltip'
import { cn } from '@/lib/utils'

interface DepositPanelProps {
  pool: CloverPool
  onClose: () => void
}

const QUICK_AMOUNTS = [100, 500, 1000]

export function DepositPanel({ pool, onClose }: DepositPanelProps) {
  const [amount, setAmount] = useState('')
  const [simpleMode, setSimpleMode] = useState(true)
  const [deposited, setDeposited] = useState(false)
  const { isConnected, hasDemoTokens, demoBalances, deposit, connect, claimDemoTokens, walkthroughStep } = useWallet()

  const maxAvail = Math.min(pool.poolCap - pool.poolUsed, isConnected && hasDemoTokens ? demoBalances.USDC : pool.poolCap - pool.poolUsed)
  const numericAmount = parseFloat(amount) || 0
  const overCap = numericAmount > (pool.poolCap - pool.poolUsed)
  const overBalance = isConnected && hasDemoTokens && numericAmount > demoBalances.USDC
  const annualEarning = numericAmount * pool.netApr
  const weeklyEarning = annualEarning / 52

  function handleDeposit() {
    if (!isConnected || !hasDemoTokens) return
    const ok = deposit(pool.id, pool.asset, pool.pair, pool.type, numericAmount, pool.spotPrice, pool.color)
    if (ok) {
      setDeposited(true)
      setTimeout(() => { setDeposited(false); onClose() }, 2200)
    }
  }

  const accentColor = pool.type === 'CALL' ? '#f97316' : '#3b82f6'
  const typeLabel = pool.type === 'CALL' ? 'CALL' : 'PUT'

  function setQuick(n: number) {
    setAmount(n === -1 ? maxAvail.toFixed(0) : n.toString())
  }

  return (
    <div
      className="rounded-xl border p-5 animate-fade-in"
      style={{ background: '#ffffff', borderColor: 'rgba(14,15,12,0.10)' }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-base" style={{ color: '#0e0f0c' }}>
            {pool.pair}
          </span>
          <span
            className="px-2 py-0.5 rounded-full text-xs font-bold"
            style={{
              background: pool.type === 'CALL' ? 'rgba(249,115,22,0.12)' : 'rgba(59,130,246,0.12)',
              color: accentColor,
            }}
          >
            {typeLabel}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1 hover:bg-black/5 transition-colors flex-shrink-0"
          style={{ color: '#9ca3af' }}
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Sub-header info */}
      <p className="text-sm mb-4" style={{ color: '#6b7280' }}>
        {pool.daysToExpiry}d to expiry · Strike{' '}
        <span className="font-mono font-semibold" style={{ color: '#0e0f0c' }}>
          {fmtUSD(pool.strike)}
        </span>{' '}
        ·{' '}
        {(() => {
          const pct = ((pool.strike - pool.spotPrice) / pool.spotPrice) * 100
          return pct >= 0 ? `ATM+${pct.toFixed(0)}%` : `ATM${pct.toFixed(0)}%`
        })()}
      </p>

      {/* Simple/Advanced toggle */}
      <div className="flex items-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => setSimpleMode(true)}
          className={cn(
            'px-2.5 py-1 rounded-full text-xs font-medium transition-all',
          )}
          style={
            simpleMode
              ? { background: '#0e0f0c', color: '#fff' }
              : { background: 'rgba(14,15,12,0.06)', color: '#6b7280' }
          }
        >
          Simple
        </button>
        <button
          type="button"
          onClick={() => setSimpleMode(false)}
          className={cn(
            'px-2.5 py-1 rounded-full text-xs font-medium transition-all',
          )}
          style={
            !simpleMode
              ? { background: '#0e0f0c', color: '#fff' }
              : { background: 'rgba(14,15,12,0.06)', color: '#6b7280' }
          }
        >
          Advanced
        </button>
      </div>

      {/* Price Range Viz — always shown */}
      <div
        className="rounded-xl p-4 mb-4"
        style={{ background: '#f7f8f7', border: '1px solid rgba(14,15,12,0.06)' }}
      >
        <PriceRangeViz
          minPrice={pool.minPrice}
          maxPrice={pool.maxPrice}
          strike={pool.strike}
          spotPrice={pool.spotPrice}
          type={pool.type}
          bandWidth={pool.bandWidth}
          lvrEst={pool.lvrEst}
        />
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-2 mb-4 sm:grid-cols-4">
        {[
          {
            label: 'APR',
            value: fmtApr(pool.apr),
            color: '#16a34a',
            tooltip:
              'Annual Percentage Rate — your gross yield before subtracting LVR losses. Driven by option premiums collected weekly.',
          },
          {
            label: 'LVR EST.',
            value: fmtApr(pool.lvrEst),
            color: '#f97316',
            tooltip:
              'Loss-Versus-Rebalancing — the cost of being an AMM LP versus simply holding. Higher volatility = higher LVR.',
          },
          {
            label: 'NET APR',
            value: fmtApr(pool.netApr),
            color: '#16a34a',
            tooltip: 'APR minus estimated LVR losses. Sample value, not a forecast.',
          },
          {
            label: 'POOL CAP',
            value: fmtCompact(pool.poolCap),
            color: '#0e0f0c',
            tooltip: 'Maximum total liquidity this pool accepts. Prevents oversaturation of the covered call.',
          },
        ].map(({ label, value, color, tooltip }) => (
          <div
            key={label}
            className="rounded-xl p-3 text-center"
            style={{ background: '#f7f8f7', border: '1px solid rgba(14,15,12,0.06)' }}
          >
            <Tooltip label={tooltip}>
              <span className="text-[10px] font-medium uppercase tracking-wide" style={{ color: '#9ca3af' }}>
                {label}
              </span>
            </Tooltip>
            <p className="font-mono font-bold text-base mt-1" style={{ color }}>
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Deposit input */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm font-medium" style={{ color: '#374151' }}>
            Deposit amount
          </span>
          <button
            type="button"
            onClick={() => setQuick(-1)}
            className="text-xs underline decoration-dotted"
            style={{ color: '#16a34a' }}
          >
            Max: {fmtUSD(maxAvail)}
          </button>
        </div>

        <div
          className="flex items-center rounded-xl border px-4 py-3 gap-3"
          style={{
            borderColor: overCap ? '#ef4444' : 'rgba(14,15,12,0.14)',
            background: '#fff',
          }}
        >
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            min={0}
            max={maxAvail}
            className="flex-1 bg-transparent text-2xl font-mono font-bold outline-none min-w-0"
            style={{ color: '#0e0f0c' }}
          />
          <span
            className="text-sm font-bold flex-shrink-0 px-2 py-1 rounded-lg"
            style={{ background: 'rgba(14,15,12,0.06)', color: '#374151' }}
          >
            USDC
          </span>
        </div>

        {/* Overcap warning */}
        {overCap && (
          <div
            className="flex items-start gap-2 mt-2 rounded-xl p-3 text-sm"
            style={{ background: 'rgba(239,68,68,0.08)', color: '#dc2626' }}
          >
            <AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span>
              Amount exceeds pool cap. Max available is{' '}
              <span className="font-mono font-semibold">{fmtUSD(maxAvail)}</span>.
            </span>
          </div>
        )}
      </div>

      {/* Quick amounts */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {QUICK_AMOUNTS.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setQuick(n)}
            className="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors hover:bg-black/10"
            style={{
              background: 'rgba(14,15,12,0.06)',
              color: '#374151',
            }}
          >
            ${n.toLocaleString('en-US')}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setQuick(-1)}
          className="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors hover:bg-black/10"
          style={{ background: 'rgba(14,15,12,0.06)', color: '#374151' }}
        >
          Max
        </button>
      </div>

      {/* Expected returns */}
      {numericAmount > 0 && (
        <div
          className="rounded-xl p-4 mb-4 animate-fade-in"
          style={{ background: 'rgba(22,163,74,0.06)', border: '1px solid rgba(22,163,74,0.15)' }}
        >
          <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: '#16a34a' }}>
            Illustration at the sample rate
          </p>
          <p className="text-sm" style={{ color: '#374151' }}>
            With{' '}
            <span className="font-mono font-semibold" style={{ color: '#0e0f0c' }}>
              {fmtUSD(numericAmount)}
            </span>{' '}
            at{' '}
            <span className="font-mono font-semibold" style={{ color: '#16a34a' }}>
              {fmtApr(pool.netApr)}
            </span>{' '}
            Net APR:
          </p>
          <div className="flex gap-4 mt-2 flex-wrap">
            <div>
              <p className="text-[10px]" style={{ color: '#9ca3af' }}>Per year</p>
              <p className="font-mono font-bold text-lg" style={{ color: '#16a34a' }}>
                +{fmtUSD(annualEarning, 2)}
              </p>
            </div>
            <div>
              <p className="text-[10px]" style={{ color: '#9ca3af' }}>Per week</p>
              <p className="font-mono font-bold text-lg" style={{ color: '#16a34a' }}>
                +{fmtUSD(weeklyEarning, 2)}
              </p>
            </div>
          </div>

          {/* Strike cap warning */}
          <div
            className="flex items-start gap-2 mt-3 rounded-lg p-2.5 text-xs"
            style={{ background: 'rgba(249,115,22,0.08)', color: '#c2410c' }}
          >
            <Zap className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
            <span>
              <span className="font-semibold">Strike cap: </span>
              Your max gain on {pool.asset} is capped at{' '}
              <span className="font-mono font-semibold">{fmtUSD(pool.strike)}</span>. If the stock falls,
              the position can lose money; the premium only offsets part of it.
            </span>
          </div>
        </div>
      )}

      {/* Over-balance warning */}
      {overBalance && !overCap && (
        <div className="flex items-start gap-2 mb-3 rounded-xl p-3 text-sm" style={{ background: 'rgba(239,68,68,0.08)', color: '#dc2626' }}>
          <AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5" />
          <span>Exceeds your USDC balance ({fmtUSD(demoBalances.USDC, 0)})</span>
        </div>
      )}

      {/* Success flash */}
      {deposited && (
        <div className="flex items-center justify-center gap-2 mb-3 rounded-xl p-3 animate-fade-in" style={{ background: 'rgba(22,163,74,0.10)', color: '#16a34a' }}>
          <CheckCircle2 className="h-5 w-5" />
          <span className="font-semibold text-sm">Deposited! Check your Portfolio.</span>
        </div>
      )}

      {/* CTA */}
      {!isConnected ? (
        <button type="button" onClick={connect}
          className="w-full rounded-xl py-3 font-bold text-sm"
          style={{ background: '#0e0f0c', color: '#ffffff' }}>
          Use demo wallet
        </button>
      ) : !hasDemoTokens ? (
        <button type="button" onClick={claimDemoTokens}
          className="w-full rounded-xl py-3 font-bold text-sm"
          style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)', color: '#ffffff' }}>
          Claim Demo Tokens First
        </button>
      ) : (
        <button
          type="button"
          onClick={handleDeposit}
          disabled={numericAmount <= 0 || overCap || overBalance || deposited}
          className="w-full rounded-xl py-3 font-bold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background: walkthroughStep === 3 ? 'linear-gradient(135deg,#22c55e,#16a34a)' : '#0e0f0c',
            color: '#ffffff',
            boxShadow: walkthroughStep === 3 ? '0 0 0 3px rgba(34,197,94,0.3)' : 'none',
          }}
        >
          {numericAmount <= 0 ? 'Enter an amount'
            : overCap ? 'Exceeds pool cap'
            : overBalance ? 'Insufficient balance'
            : `Deposit ${fmtUSD(numericAmount)} USDC`}
        </button>
      )}

      {isConnected && hasDemoTokens && (
        <p className="text-center text-xs mt-2" style={{ color: '#9ca3af' }}>
          Balance: <span className="font-mono font-medium" style={{ color: '#0e0f0c' }}>{fmtUSD(demoBalances.USDC, 0)} USDC</span>
        </p>
      )}
    </div>
  )
}
