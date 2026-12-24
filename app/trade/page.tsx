'use client'

import { CloverHeader } from '@/components/clover/CloverHeader'
import { TradeWidget } from '@/components/clover/TradeWidget'
import { MOCK_POOLS, fmtApr } from '@/lib/clover'

export default function TradePage() {
  return (
    <div className="min-h-screen" style={{ background: '#f7f8f7' }}>
      <CloverHeader />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Page heading */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold" style={{ color: '#0e0f0c' }}>
            Buy ccTokens
          </h1>
          <p className="text-sm mt-1 max-w-md mx-auto" style={{ color: '#6b7280' }}>
            A ccToken is a share of a covered-call pool: stock exposure, a capped upside and option premium.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-start justify-center">
          {/* Trade widget */}
          <div className="w-full max-w-sm mx-auto lg:mx-0">
            <TradeWidget />
          </div>

          {/* Info sidebar */}
          <div className="w-full max-w-sm mx-auto lg:mx-0 space-y-4">
            {/* What is a ccToken */}
            <div
              className="rounded-xl p-5"
              style={{ background: '#ffffff', border: '1px solid rgba(14,15,12,0.10)' }}
            >
              <h3 className="font-bold text-sm mb-3" style={{ color: '#0e0f0c' }}>
                What is a ccToken?
              </h3>
              <div className="space-y-3">
                {[
                  {
                    step: '1',
                    text: 'You deposit USDC and receive a ccToken (e.g., ccNVDA).',
                  },
                  {
                    step: '2',
                    text: 'The protocol writes weekly covered calls on the underlying stock.',
                  },
                  {
                    step: '3',
                    text: 'Option premiums are shared across the pool.',
                  },
                  {
                    step: '4',
                    text: 'The ccToken rises with premium and falls if the stock drops.',
                  },
                ].map(({ step, text }) => (
                  <div key={step} className="flex gap-3">
                    <div
                      className="h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: '#0e0f0c', color: '#ffffff' }}
                    >
                      {step}
                    </div>
                    <p className="text-xs leading-relaxed pt-0.5" style={{ color: '#374151' }}>
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Available pools */}
            <div
              className="rounded-xl p-5"
              style={{ background: '#ffffff', border: '1px solid rgba(14,15,12,0.10)' }}
            >
              <h3 className="font-bold text-sm mb-3" style={{ color: '#0e0f0c' }}>
                Available Pools
              </h3>
              <div className="space-y-2">
                {MOCK_POOLS.map((pool) => (
                  <div
                    key={pool.id}
                    className="flex items-center justify-between py-2"
                    style={{ borderBottom: '1px solid rgba(14,15,12,0.06)' }}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="h-6 w-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0"
                        style={{ background: pool.color }}
                      >
                        {pool.initials[0]}
                      </div>
                      <span className="text-sm font-medium" style={{ color: '#0e0f0c' }}>
                        cc{pool.asset}
                      </span>
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded font-bold"
                        style={{
                          background:
                            pool.type === 'CALL' ? 'rgba(249,115,22,0.12)' : 'rgba(59,130,246,0.12)',
                          color: pool.type === 'CALL' ? '#f97316' : '#3b82f6',
                        }}
                      >
                        {pool.type}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-sm" style={{ color: '#16a34a' }}>
                      {fmtApr(pool.apr)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
