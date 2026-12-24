'use client'

import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface TooltipProps {
  label: string
  children: React.ReactNode
  className?: string
}

export function Tooltip({ label, children, className }: TooltipProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    if (!open) return
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [open])

  return (
    <div ref={ref} className={cn('relative inline-flex items-center', className)}>
      {children}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold leading-none flex-shrink-0"
        style={{
          background: 'rgba(14,15,12,0.08)',
          color: '#6b7280',
          border: '1px solid rgba(14,15,12,0.12)',
        }}
        aria-label="More information"
      >
        ?
      </button>
      {open && (
        <div
          className="absolute bottom-full left-0 mb-2 z-50 w-64 rounded-xl p-3 text-xs leading-relaxed shadow-lg"
          style={{
            background: '#1a1c18',
            color: '#e8ebe6',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          {label}
          <div
            className="absolute -bottom-1 left-4 h-2 w-2 rotate-45"
            style={{ background: '#1a1c18' }}
          />
        </div>
      )}
    </div>
  )
}

// Standalone question-mark badge for inline use
interface InfoBadgeProps {
  text: string
  className?: string
}

export function InfoBadge({ text, className }: InfoBadgeProps) {
  return (
    <Tooltip label={text} className={className}>
      <span />
    </Tooltip>
  )
}
