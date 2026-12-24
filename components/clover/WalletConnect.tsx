'use client'

import { useState, useRef, useEffect } from 'react'
import { LogOut, Copy, ChevronDown } from 'lucide-react'
import { useWallet } from '@/lib/wallet-store'
import { fmtUSD, fmtCompact } from '@/lib/clover'
import { cn } from '@/lib/utils'

function shortAddr(addr: string) {
  if (addr.length <= 13) return addr
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`
}

export function WalletConnect() {
  const { address, isConnected, hasDemoTokens, demoBalances, connect, disconnect, claimDemoTokens, walkthroughStep } =
    useWallet()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    if (!open) return
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [open])

  function copyAddress() {
    if (!address) return
    navigator.clipboard.writeText(address).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  if (!isConnected) {
    return (
      <button
        type="button"
        onClick={connect}
        className={cn(
          'flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-all',
          walkthroughStep === 0
            ? 'animate-pulse ring-2 ring-green-400 ring-offset-1'
            : '',
        )}
        style={{ background: '#0e0f0c', color: '#ffffff' }}
      >
        <span className="h-2 w-2 rounded-full bg-gray-400" />
        Use demo wallet
      </button>
    )
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:bg-black/5"
        style={{ border: '1px solid rgba(14,15,12,0.12)', color: '#374151' }}
      >
        <span className="h-2 w-2 rounded-full flex-shrink-0" style={{ background: '#16a34a' }} />
        <span className="font-mono text-xs">{shortAddr(address!)}</span>
        <ChevronDown className="h-3 w-3" style={{ color: '#9ca3af' }} />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-2 w-64 rounded-2xl shadow-xl border z-50 overflow-hidden animate-fade-in"
          style={{ background: '#ffffff', borderColor: 'rgba(14,15,12,0.10)' }}
        >
          {/* Address header */}
          <div className="px-4 py-3" style={{ borderBottom: '1px solid rgba(14,15,12,0.06)' }}>
            <p className="text-[10px] uppercase tracking-wide font-medium mb-1" style={{ color: '#9ca3af' }}>
              Connected
            </p>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-sm font-semibold truncate" style={{ color: '#0e0f0c' }}>
                {shortAddr(address!)}
              </span>
              <button
                type="button"
                onClick={copyAddress}
                className="flex-shrink-0 text-xs flex items-center gap-1 rounded px-1.5 py-0.5 transition-colors hover:bg-gray-100"
                style={{ color: '#6b7280' }}
              >
                <Copy className="h-3 w-3" />
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Balances */}
          <div className="px-4 py-3" style={{ borderBottom: '1px solid rgba(14,15,12,0.06)' }}>
            <p className="text-[10px] uppercase tracking-wide font-medium mb-2" style={{ color: '#9ca3af' }}>
              Demo Balances
            </p>
            {hasDemoTokens ? (
              <div className="space-y-1.5">
                {[
                  { label: 'USDC', value: fmtUSD(demoBalances.USDC, 0) },
                  { label: 'xNVDA', value: `${demoBalances.xNVDA} tokens` },
                  { label: 'xTSLA', value: `${demoBalances.xTSLA} tokens` },
                  { label: 'xAAPL', value: `${demoBalances.xAAPL} tokens` },
                  { label: 'xETH', value: `${demoBalances.xETH} ETH` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between text-sm">
                    <span style={{ color: '#6b7280' }}>{label}</span>
                    <span className="font-mono font-medium" style={{ color: '#0e0f0c' }}>{value}</span>
                  </div>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => { claimDemoTokens(); setOpen(false) }}
                className="w-full rounded-xl py-2.5 text-sm font-semibold transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)', color: '#ffffff' }}
              >
                Claim Demo Tokens
              </button>
            )}
          </div>

          {/* Disconnect */}
          <div className="px-4 py-2">
            <button
              type="button"
              onClick={() => { disconnect(); setOpen(false) }}
              className="flex items-center gap-2 w-full px-2 py-2 rounded-lg text-sm transition-colors hover:bg-red-50"
              style={{ color: '#dc2626' }}
            >
              <LogOut className="h-4 w-4" />
              Disconnect
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
