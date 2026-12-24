'use client'

import { Coins } from 'lucide-react'
import { useWallet } from '@/lib/wallet-store'
import { fmtUSD } from '@/lib/clover'

export function DemoTokensBanner() {
  const { isConnected, hasDemoTokens, demoBalances, claimDemoTokens, walkthroughStep } = useWallet()

  if (!isConnected || hasDemoTokens) return null

  return (
    <div
      className="rounded-2xl p-4 mb-6 flex items-center justify-between gap-4 flex-wrap animate-fade-in"
      style={{
        background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
        border: '1.5px solid rgba(22,163,74,0.3)',
        boxShadow: walkthroughStep === 1 ? '0 0 0 3px rgba(34,197,94,0.35)' : 'none',
      }}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className="h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(22,163,74,0.15)' }}
        >
          <Coins className="h-5 w-5" style={{ color: '#16a34a' }} />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-sm" style={{ color: '#14532d' }}>
            Load demo tokens to try Clover
          </p>
          <p className="text-xs mt-0.5" style={{ color: '#16a34a' }}>
            Get 10,000 USDC + xNVDA, xTSLA, xAAPL &amp; xETH — no real funds needed
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={claimDemoTokens}
        className="rounded-xl px-5 py-2.5 text-sm font-bold transition-all hover:opacity-90 flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)', color: '#ffffff' }}
      >
        Load demo tokens
      </button>
    </div>
  )
}

export function WalletBalanceBar() {
  const { isConnected, hasDemoTokens, demoBalances } = useWallet()
  if (!isConnected || !hasDemoTokens) return null

  return (
    <div
      className="rounded-xl px-4 py-2.5 mb-4 flex items-center gap-4 flex-wrap text-sm animate-fade-in"
      style={{ background: '#ffffff', border: '1px solid rgba(14,15,12,0.08)' }}
    >
      <span className="text-[10px] uppercase tracking-wide font-semibold" style={{ color: '#9ca3af' }}>
        Wallet
      </span>
      {[
        { label: 'USDC', val: fmtUSD(demoBalances.USDC, 0) },
        { label: 'xNVDA', val: `${demoBalances.xNVDA}` },
        { label: 'xTSLA', val: `${demoBalances.xTSLA}` },
        { label: 'xAAPL', val: `${demoBalances.xAAPL}` },
        { label: 'xETH', val: `${demoBalances.xETH}` },
      ].map(({ label, val }) => (
        <div key={label} className="flex items-center gap-1.5">
          <span style={{ color: '#9ca3af' }}>{label}</span>
          <span className="font-mono font-semibold" style={{ color: '#0e0f0c' }}>{val}</span>
        </div>
      ))}
    </div>
  )
}
