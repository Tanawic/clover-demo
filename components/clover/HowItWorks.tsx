'use client'

import { useState, useEffect } from 'react'
import { X, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

const STORAGE_KEY = 'clover_how_dismissed'

export function HowItWorks() {
  const [dismissed, setDismissed] = useState(true) // start hidden, check localStorage
  const [accordionOpen, setAccordionOpen] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved !== 'true') setDismissed(false)
  }, [])

  function dismiss() {
    localStorage.setItem(STORAGE_KEY, 'true')
    setDismissed(true)
  }

  if (dismissed) return null

  return (
    <div
      className="rounded-xl border p-5 mb-6 animate-fade-in"
      style={{
        background: 'linear-gradient(135deg, #f0fdf4 0%, #fefce8 100%)',
        borderColor: 'rgba(22,163,74,0.2)',
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="font-bold text-base" style={{ color: '#0e0f0c' }}>
            How Clover Protocol Works
          </h2>
          <p className="text-sm mt-0.5" style={{ color: '#6b7280' }}>
            Small holders pool tokenized stocks, write covered calls together and split the premium.
          </p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          className="ml-4 flex-shrink-0 rounded-full p-1 transition-colors hover:bg-black/5"
          style={{ color: '#6b7280' }}
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          {
            icon: '🏦',
            title: 'Pick a stock',
            desc: 'Choose a tokenized stock you like — TSLA, NVDA, AAPL, or ETH. Sample assets only.',
          },
          {
            icon: '💰',
            title: 'Deposit once',
            desc: 'The design pools USDC deposits and writes weekly covered calls against the stock.',
          },
          {
            icon: '📈',
            title: 'Share the premium',
            desc: 'Premium is split by pool share. In return, gains above the strike are given up.',
          },
        ].map(({ icon, title, desc }) => (
          <div
            key={title}
            className="flex gap-3 rounded-xl p-3"
            style={{ background: 'rgba(255,255,255,0.7)' }}
          >
            <span className="text-2xl flex-shrink-0 leading-none mt-0.5">{icon}</span>
            <div>
              <p className="font-semibold text-sm" style={{ color: '#0e0f0c' }}>{title}</p>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: '#6b7280' }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Accordion: What is a covered call */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setAccordionOpen((v) => !v)}
          className="flex items-center gap-1.5 text-sm font-medium transition-colors"
          style={{ color: '#16a34a' }}
        >
          {accordionOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          What is a covered call?
        </button>
        {accordionOpen && (
          <div
            className="mt-3 rounded-xl p-4 text-sm leading-relaxed animate-fade-in"
            style={{
              background: 'rgba(255,255,255,0.8)',
              color: '#374151',
              borderLeft: '3px solid #16a34a',
            }}
          >
            <p className="font-medium mb-2" style={{ color: '#0e0f0c' }}>
              Think of it like renting out your stock.
            </p>
            <p>
              Someone pays you a fee (the &ldquo;premium&rdquo;) for the right to buy your stock at a fixed
              price (the &ldquo;strike&rdquo;) within a set period.
            </p>
            <ul className="mt-2 space-y-1.5 list-none">
              <li className="flex gap-2">
                <span className="text-green-600 font-bold flex-shrink-0">✓</span>
                <span>If the stock stays below the strike — you keep the rent and your stock, which may have lost value.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-amber-500 font-bold flex-shrink-0">→</span>
                <span>If the stock rises above the strike — you sell at the strike, keep the rent, and miss any gain above it.</span>
              </li>
            </ul>
            <p className="mt-2 text-xs" style={{ color: '#9ca3af' }}>
              The premium only cushions a fall. If the stock drops sharply, the position loses money.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
