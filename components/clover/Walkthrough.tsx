'use client'

import Link from 'next/link'
import { ArrowRight, X } from 'lucide-react'
import { useWallet } from '@/lib/wallet-store'

interface Step {
  step: number
  title: string
  body: string
  cta?: string
  position: 'top-center' | 'bottom-center' | 'center'
}

const STEPS: Step[] = [
  {
    step: 0,
    title: '👋 Welcome to Clover',
    body: 'A course-project prototype for pooling tokenized stocks to write weekly covered calls. Every balance and price here is simulated.',
    cta: 'Start Tour',
    position: 'center',
  },
  {
    step: 1,
    title: '1 / 4 — Load demo tokens',
    body: 'Click "Load demo tokens" in the green banner to load your demo wallet with 10,000 USDC and tokenized stocks.',
    position: 'top-center',
  },
  {
    step: 2,
    title: '2 / 4 — Pick a Pool',
    body: 'Click any pool row below to expand its deposit panel. All rates are sample values.',
    position: 'top-center',
  },
  {
    step: 3,
    title: '3 / 4 — Enter Amount & Deposit',
    body: 'Enter an amount (try $1,000) or use a quick-pick button, then hit "Deposit". No real funds move.',
    position: 'bottom-center',
  },
  {
    step: 4,
    title: '4 / 4 — Position opened',
    body: 'Open the Portfolio tab to see the simulated position.',
    cta: 'See Portfolio',
    position: 'center',
  },
]

export function Walkthrough() {
  const { walkthroughStep, nextWalkthroughStep, dismissWalkthrough, isConnected } = useWallet()

  // Don't show step 0 unless explicitly not dismissed
  if (walkthroughStep === -1) return null
  // Only show overlay modal for steps 0 and 4
  if (walkthroughStep !== 0 && walkthroughStep !== 4) return null

  const step = STEPS.find((s) => s.step === walkthroughStep)
  if (!step) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(2px)' }}
        onClick={dismissWalkthrough}
      />

      {/* Modal */}
      <div
        className="fixed z-[61] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm rounded-2xl p-6 shadow-2xl animate-fade-in"
        style={{ background: '#ffffff' }}
      >
        {/* Close */}
        <button
          type="button"
          onClick={dismissWalkthrough}
          className="absolute top-4 right-4 rounded-full p-1 hover:bg-gray-100"
          style={{ color: '#9ca3af' }}
        >
          <X className="h-4 w-4" />
        </button>

        {/* Clover icon */}
        <div className="text-3xl mb-3">🍀</div>

        <h3 className="font-bold text-lg mb-2" style={{ color: '#0e0f0c' }}>
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed mb-5" style={{ color: '#6b7280' }}>
          {step.body}
        </p>

        {/* Progress dots */}
        <div className="flex items-center gap-1.5 mb-4">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: s.step === walkthroughStep ? '20px' : '6px',
                background: s.step <= walkthroughStep ? '#16a34a' : 'rgba(14,15,12,0.12)',
              }}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          {walkthroughStep === 4 && (
            <Link
              href="/portfolio"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 font-bold text-sm"
              style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)', color: '#ffffff' }}
              onClick={dismissWalkthrough}
            >
              View Portfolio <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          {walkthroughStep === 0 && (
            <button
              type="button"
              onClick={isConnected ? nextWalkthroughStep : nextWalkthroughStep}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 font-bold text-sm"
              style={{ background: '#0e0f0c', color: '#ffffff' }}
            >
              {step.cta ?? 'Next'} <ArrowRight className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={dismissWalkthrough}
            className="rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-gray-100"
            style={{ color: '#6b7280' }}
          >
            Skip
          </button>
        </div>
      </div>
    </>
  )
}

/* Inline step indicator shown between header and content */
export function WalkthroughStepBadge() {
  const { walkthroughStep, dismissWalkthrough, isConnected } = useWallet()
  if (walkthroughStep <= 0 || walkthroughStep === 4 || walkthroughStep === -1) return null

  const labels = ['', 'Load demo tokens ↓', 'Pick a pool ↓', 'Enter amount & deposit ↓']
  const label = walkthroughStep === 1 && !isConnected ? 'Click "Use demo wallet" ↑' : labels[walkthroughStep] ?? ''

  return (
    <div
      className="flex items-center justify-between rounded-xl px-4 py-2.5 mb-4 animate-fade-in"
      style={{
        background: 'rgba(22,163,74,0.08)',
        border: '1.5px dashed rgba(22,163,74,0.4)',
      }}
    >
      <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: '#16a34a' }}>
        <span className="text-base">🍀</span>
        Step {walkthroughStep} of 4 — {label}
      </div>
      <button
        type="button"
        onClick={dismissWalkthrough}
        className="text-xs rounded px-2 py-1 hover:bg-green-100"
        style={{ color: '#6b7280' }}
      >
        Dismiss
      </button>
    </div>
  )
}
