'use client'

import { PoolType } from '@/lib/clover'
import { fmtUSD } from '@/lib/clover'
import { cn } from '@/lib/utils'

interface PriceRangeVizProps {
  minPrice: number
  maxPrice: number
  strike: number
  spotPrice: number
  type: PoolType
  bandWidth: number
  lvrEst: number
  className?: string
}

function pct(value: number, min: number, max: number): number {
  return Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100))
}

export function PriceRangeViz({
  minPrice,
  maxPrice,
  strike,
  spotPrice,
  type,
  bandWidth,
  lvrEst,
  className,
}: PriceRangeVizProps) {
  const accentColor = type === 'CALL' ? '#f97316' : '#3b82f6'

  // Expand view window by 12% on each side for breathing room
  const viewMin = minPrice * 0.88
  const viewMax = maxPrice * 1.12

  const fillLeft = pct(minPrice, viewMin, viewMax)
  const fillRight = pct(maxPrice, viewMin, viewMax)
  const strikePct = pct(strike, viewMin, viewMax)
  const spotPct = pct(spotPrice, viewMin, viewMax)

  return (
    <div className={cn('', className)}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium" style={{ color: '#6b7280' }}>
          Price Range
        </span>
        <span className="text-xs" style={{ color: '#6b7280' }}>
          Band width:{' '}
          <span className="font-mono font-semibold" style={{ color: '#0e0f0c' }}>
            {(bandWidth * 100).toFixed(0)}%
          </span>
          {' · '}LVR ≈{' '}
          <span className="font-mono font-semibold" style={{ color: '#0e0f0c' }}>
            {(lvrEst * 100).toFixed(1)}%
          </span>
        </span>
      </div>

      {/* Track */}
      <div className="relative h-8 w-full">
        {/* Gray track background */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-full h-2 rounded-full"
          style={{ background: 'rgba(14,15,12,0.08)' }}
        />

        {/* Colored fill between min and max */}
        <div
          className="absolute top-1/2 -translate-y-1/2 h-2 rounded-full"
          style={{
            background: accentColor,
            opacity: 0.35,
            left: `${fillLeft}%`,
            width: `${fillRight - fillLeft}%`,
          }}
        />

        {/* Strike chip */}
        <div
          className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center"
          style={{ left: `${strikePct}%`, transform: 'translate(-50%, -50%)' }}
        >
          <div
            className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold leading-none"
            style={{ background: '#1a1c18', color: '#ffffff' }}
          >
            K=${strike.toLocaleString('en-US')}
          </div>
        </div>

        {/* Min handle (circle) */}
        <div
          className="absolute top-1/2 -translate-y-1/2"
          style={{ left: `${fillLeft}%`, transform: 'translate(-50%, -50%)' }}
        >
          <div
            className="h-4 w-4 rounded-full border-2 border-white shadow-md"
            style={{ background: accentColor }}
          />
        </div>

        {/* Max handle (circle) */}
        <div
          className="absolute top-1/2 -translate-y-1/2"
          style={{ left: `${fillRight}%`, transform: 'translate(-50%, -50%)' }}
        >
          <div
            className="h-4 w-4 rounded-full border-2 border-white shadow-md"
            style={{ background: accentColor }}
          />
        </div>

        {/* Current spot price dot */}
        <div
          className="absolute top-1/2 -translate-y-1/2"
          style={{ left: `${spotPct}%`, transform: 'translate(-50%, -50%)' }}
        >
          <div
            className="h-2.5 w-2.5 rounded-full border-2 border-white shadow"
            style={{ background: '#16a34a' }}
          />
        </div>
      </div>

      {/* Labels */}
      <div className="relative mt-1.5 h-5">
        <span
          className="absolute left-0 text-[10px] font-mono"
          style={{ left: `${fillLeft}%`, transform: 'translateX(-50%)', color: '#6b7280', whiteSpace: 'nowrap' }}
        >
          {fmtUSD(minPrice)}
        </span>
        <span
          className="absolute text-[10px] font-mono"
          style={{ left: `${spotPct}%`, transform: 'translateX(-50%)', color: '#16a34a', whiteSpace: 'nowrap' }}
        >
          spot
        </span>
        <span
          className="absolute text-[10px] font-mono"
          style={{ left: `${fillRight}%`, transform: 'translateX(-50%)', color: '#6b7280', whiteSpace: 'nowrap' }}
        >
          {fmtUSD(maxPrice)}
        </span>
      </div>

      <div className="flex justify-between mt-3 text-[10px]" style={{ color: '#9ca3af' }}>
        <span>
          Min price (S&#x2113;){' '}
          <span className="font-mono" style={{ color: '#374151' }}>
            {fmtUSD(minPrice)}
          </span>
        </span>
        <span>
          Max price (S&#x1d64;){' '}
          <span className="font-mono" style={{ color: '#374151' }}>
            {fmtUSD(maxPrice)}
          </span>
        </span>
      </div>
    </div>
  )
}
