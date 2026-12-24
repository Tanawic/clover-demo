'use client'

import { CloverHeader } from '@/components/clover/CloverHeader'
import { PortfolioView } from '@/components/clover/PortfolioView'

export default function PortfolioPage() {
  return (
    <div className="min-h-screen" style={{ background: '#f7f8f7' }}>
      <CloverHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <PortfolioView />
      </main>
    </div>
  )
}
