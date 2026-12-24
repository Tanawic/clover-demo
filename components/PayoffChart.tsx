// Value at expiry per share: bought at 100, strike 110, sample premium 1.
const S0 = 100, K = 110, PREMIUM = 1
const LO = 80, HI = 130, W = 560, H = 300, L = 44, R = 12, T = 14, B = 40
const PMIN = -22, PMAX = 32
const x = (s: number) => L + ((s - LO) / (HI - LO)) * (W - L - R)
const y = (p: number) => T + ((PMAX - p) / (PMAX - PMIN)) * (H - T - B)
const stock = (s: number) => s - S0
const covered = (s: number) => Math.min(s, K) - S0 + PREMIUM
const line = (f: (s: number) => number, pts: number[]) => pts.map((s) => `${x(s)},${y(f(s))}`).join(' ')

export function PayoffChart() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img"
      aria-label="Profit at expiry. The covered call earns one dollar more than the stock up to the strike of 110, then stays flat at 11 dollars.">
      {[-20, -10, 0, 10, 20, 30].map((p) => (
        <g key={p}>
          <line x1={L} x2={W - R} y1={y(p)} y2={y(p)} stroke={p === 0 ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.07)'} />
          <text x={L - 8} y={y(p) + 4} textAnchor="end" fontSize="12" fill="#9aa396">{p}</text>
        </g>
      ))}
      {[80, 90, 100, 110, 120, 130].map((s) => (
        <text key={s} x={x(s)} y={H - B + 18} textAnchor="middle" fontSize="12" fill="#9aa396">{s}</text>
      ))}
      <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fontSize="12" fill="#9aa396">Stock price at expiry ($)</text>
      <line x1={x(K)} x2={x(K)} y1={T} y2={H - B} stroke="rgba(255,255,255,.3)" strokeDasharray="4 4" />
      <text x={x(K) - 6} y={T + 12} textAnchor="end" fontSize="12" fill="#c8cfc4">Strike 110</text>
      <polyline points={line(stock, [LO, HI])} fill="none" stroke="#9aa396" strokeWidth="2" strokeDasharray="6 5" />
      <polyline points={line(covered, [LO, K, HI])} fill="none" stroke="#22c55e" strokeWidth="3" />
      <text x={x(119)} y={y(23)} textAnchor="end" fontSize="13" fill="#c8cfc4">Stock only</text>
      <text x={x(129)} y={y(11) + 20} textAnchor="end" fontSize="13" fontWeight="700" fill="#4ade80">Covered call</text>
    </svg>
  )
}
