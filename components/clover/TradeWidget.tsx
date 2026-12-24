'use client'

import { useState, useRef, useEffect } from 'react'
import { ArrowUpDown, ChevronDown } from 'lucide-react'
import { MOCK_POOLS, fmtUSD, fmtApr } from '@/lib/clover'
import { useWallet } from '@/lib/wallet-store'
import { cn } from '@/lib/utils'

const CC_TOKENS = MOCK_POOLS.map((p) => ({
  symbol: `cc${p.asset}`,
  pool: p,
}))

export function TradeWidget() {
  const { isConnected, hasDemoTokens, demoBalances, connect, claimDemoTokens, deposit } = useWallet()
  const [done, setDone] = useState(false)
  const [payAmount, setPayAmount] = useState('')
  const [selectedToken, setSelectedToken] = useState(CC_TOKENS[0])
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown on outside click
  useEffect(() => {
    if (!dropdownOpen) return
    function handle(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [dropdownOpen])

  const pricePerToken = selectedToken.pool.spotPrice
  const numericPay = parseFloat(payAmount) || 0
  const receiveAmount = numericPay > 0 ? numericPay / pricePerToken : 0
  const priceImpact = numericPay > 10000 ? '~0.12%' : '<0.1%'

  function act() {
    if (!isConnected) return connect()
    if (!hasDemoTokens) return claimDemoTokens()
    const p = selectedToken.pool
    if (deposit(p.id, p.asset, p.pair, p.type, numericPay, p.spotPrice, p.color)) {
      setPayAmount('')
      setDone(true)
      setTimeout(() => setDone(false), 2500)
    }
  }
  const ready = isConnected && hasDemoTokens
  const tooMuch = ready && numericPay > demoBalances.USDC

  return (
    <div
      className="rounded-2xl border p-5 max-w-sm mx-auto shadow-sm"
      style={{ background: '#ffffff', borderColor: 'rgba(14,15,12,0.10)' }}
    >
      <p className="font-bold text-base mb-4" style={{ color: '#0e0f0c' }}>
        Swap
      </p>

      {/* You pay */}
      <div
        className="rounded-xl border p-4 mb-1"
        style={{ background: '#f7f8f7', borderColor: 'rgba(14,15,12,0.08)' }}
      >
        <p className="text-xs mb-2" style={{ color: '#9ca3af' }}>
          You pay
        </p>
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={payAmount}
            onChange={(e) => setPayAmount(e.target.value)}
            placeholder="0.00"
            className="flex-1 bg-transparent text-2xl font-mono font-bold outline-none min-w-0"
            style={{ color: '#0e0f0c' }}
          />
          <div
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 flex-shrink-0"
            style={{ background: '#e8ebe6' }}
          >
            <div className="h-4 w-4 rounded-full bg-blue-500 text-white text-[8px] flex items-center justify-center font-bold">
              U
            </div>
            <span className="font-bold text-sm" style={{ color: '#0e0f0c' }}>
              USDC
            </span>
          </div>
        </div>
        {numericPay > 0 && (
          <p className="text-xs mt-1" style={{ color: '#9ca3af' }}>
            ≈ {fmtUSD(numericPay)}
          </p>
        )}
      </div>

      {/* Flip button */}
      <div className="flex justify-center my-1 relative z-10">
        <div
          className="rounded-full p-2"
          style={{
            background: '#ffffff',
            border: '2px solid rgba(14,15,12,0.10)',
            color: '#6b7280',
          }}
        >
          <ArrowUpDown className="h-4 w-4" />
        </div>
      </div>

      {/* You receive */}
      <div
        className="rounded-xl border p-4"
        style={{ background: '#f7f8f7', borderColor: 'rgba(14,15,12,0.08)' }}
      >
        <p className="text-xs mb-2" style={{ color: '#9ca3af' }}>
          You receive
        </p>
        <div className="flex items-center gap-3">
          <span className="flex-1 text-2xl font-mono font-bold" style={{ color: '#0e0f0c' }}>
            {receiveAmount > 0 ? receiveAmount.toFixed(4) : '0.0000'}
          </span>

          {/* Token selector */}
          <div ref={dropdownRef} className="relative flex-shrink-0">
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors hover:bg-gray-100"
              style={{
                background: '#e8ebe6',
                border: '1px solid rgba(14,15,12,0.10)',
              }}
            >
              <div
                className="h-4 w-4 rounded-full flex items-center justify-center text-white text-[8px] font-bold flex-shrink-0"
                style={{ background: selectedToken.pool.color }}
              >
                {selectedToken.pool.initials[0]}
              </div>
              <span className="font-bold text-sm" style={{ color: '#0e0f0c' }}>
                {selectedToken.symbol}
              </span>
              <ChevronDown className="h-3 w-3" style={{ color: '#6b7280' }} />
            </button>

            {dropdownOpen && (
              <div
                className="absolute right-0 top-full mt-1 rounded-xl border shadow-lg py-1 z-50 min-w-[140px]"
                style={{ background: '#ffffff', borderColor: 'rgba(14,15,12,0.10)' }}
              >
                {CC_TOKENS.map((t) => (
                  <button
                    key={t.symbol}
                    type="button"
                    onClick={() => {
                      setSelectedToken(t)
                      setDropdownOpen(false)
                    }}
                    className={cn(
                      'flex items-center gap-2 w-full px-3 py-2 text-sm text-left transition-colors hover:bg-gray-50',
                      selectedToken.symbol === t.symbol ? 'font-semibold' : ''
                    )}
                    style={{ color: '#0e0f0c' }}
                  >
                    <div
                      className="h-5 w-5 rounded-full flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0"
                      style={{ background: t.pool.color }}
                    >
                      {t.pool.initials[0]}
                    </div>
                    {t.symbol}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rate info */}
      <div
        className="rounded-xl p-3 mt-3 space-y-1.5"
        style={{ background: '#f7f8f7' }}
      >
        <div className="flex justify-between text-xs">
          <span style={{ color: '#9ca3af' }}>1 {selectedToken.symbol}</span>
          <span className="font-mono font-semibold" style={{ color: '#374151' }}>
            ≈ {fmtUSD(selectedToken.pool.spotPrice)}
          </span>
        </div>
        <div className="flex justify-between text-xs">
          <span style={{ color: '#9ca3af' }}>Earns</span>
          <span className="font-mono font-bold" style={{ color: '#16a34a' }}>
            {fmtApr(selectedToken.pool.apr)} APR
          </span>
        </div>
        <div className="flex justify-between text-xs">
          <span style={{ color: '#9ca3af' }}>Price impact</span>
          <span className="font-mono" style={{ color: '#374151' }}>
            {priceImpact}
          </span>
        </div>
      </div>

      {/* Beginner note */}
      <div
        className="rounded-xl p-3 mt-3 text-xs leading-relaxed"
        style={{
          background: 'rgba(59,130,246,0.06)',
          borderLeft: '3px solid #3b82f6',
          color: '#374151',
        }}
      >
        <span className="font-semibold" style={{ color: '#1d4ed8' }}>
          What does this mean?{' '}
        </span>
        Buying {selectedToken.symbol} = owning {selectedToken.pool.asset} exposure plus option premium
        (
        <span className="font-mono font-semibold">{fmtApr(selectedToken.pool.apr)} APR</span>). Your max
        gain on {selectedToken.pool.asset} is capped at{' '}
        <span className="font-mono font-semibold">{fmtUSD(selectedToken.pool.strike)}</span>.
      </div>

      {/* CTA */}
      <button
        type="button"
        onClick={act}
        disabled={ready && (numericPay <= 0 || tooMuch)}
        className="w-full rounded-xl py-3 font-bold text-sm mt-4 transition-all disabled:opacity-40"
        style={{ background: '#0e0f0c', color: '#ffffff' }}
      >
        {done ? 'Added to Portfolio' : !isConnected ? 'Use demo wallet' : !hasDemoTokens ? 'Load demo tokens' : tooMuch ? 'Insufficient demo balance' : 'Buy (simulated)'}
      </button>
    </div>
  )
}
