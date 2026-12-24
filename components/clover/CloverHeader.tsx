'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { WalletConnect } from './WalletConnect'

const NAV_TABS = [
  { label: 'Trade', href: '/trade' },
  { label: 'Pool', href: '/pool' },
  { label: 'Portfolio', href: '/portfolio' },
]

export function CloverHeader() {
  const pathname = usePathname()

  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6 h-14"
      style={{
        background: 'rgba(255,255,255,0.95)',
        borderBottom: '1px solid rgba(14,15,12,0.08)',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Brand */}
      <Link
        href="/"
        className="flex items-center gap-2 font-bold text-base select-none"
        style={{ color: '#0e0f0c' }}
      >
        <span className="text-xl leading-none">🍀</span>
        <span className="hidden sm:inline">Clover</span>
      </Link>

      {/* Nav tabs */}
      <nav className="flex items-center sm:gap-1">
        {NAV_TABS.map(({ label, href }) => {
          const active = pathname.replace(/\/$/, '') === href || (href === '/pool' && pathname === '/')
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'px-2 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all',
                active ? '' : 'hover:bg-black/5'
              )}
              style={
                active
                  ? { background: '#0e0f0c', color: '#ffffff' }
                  : { color: '#6b7280' }
              }
            >
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Live wallet button */}
      <WalletConnect />
    </header>
  )
}
