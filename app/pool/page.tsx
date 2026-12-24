'use client'

import { CloverHeader } from '@/components/clover/CloverHeader'
import { HowItWorks } from '@/components/clover/HowItWorks'
import { PoolTable } from '@/components/clover/PoolTable'
import { DemoTokensBanner, WalletBalanceBar } from '@/components/clover/DemoTokensBanner'
import { Walkthrough, WalkthroughStepBadge } from '@/components/clover/Walkthrough'

export default function PoolPage() {
  return (
    <div className="min-h-screen" style={{ background: '#f7f8f7' }}>
      <CloverHeader />

      {/* Walkthrough modal overlay */}
      <Walkthrough />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Page heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold" style={{ color: '#0e0f0c' }}>
            Liquidity Pools
          </h1>
          <p className="text-sm mt-1" style={{ color: '#6b7280' }}>
            Pool small deposits to write covered calls on tokenized stocks and share the option premium.
          </p>
        </div>

        {/* Walkthrough step banner */}
        <WalkthroughStepBadge />

        {/* Demo tokens claim */}
        <DemoTokensBanner />

        {/* Wallet balance bar */}
        <WalletBalanceBar />

        {/* How it works banner */}
        <HowItWorks />

        {/* Pool table with inline deposit */}
        <PoolTable />
      </main>
    </div>
  )
}
