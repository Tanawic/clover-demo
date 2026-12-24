import Link from 'next/link'
import { PayoffChart } from '@/components/PayoffChart'

const MUTED = '#a3ab9f'
const card = { background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.1)' }
const greenCard = { background: 'rgba(34,197,94,.1)', border: '1px solid rgba(34,197,94,.35)' }

function DemoButton() {
  return (
    <Link href="/pool" className="rounded-full px-7 py-3 text-sm font-extrabold transition-transform hover:-translate-y-0.5"
      style={{ background: '#22c55e', color: '#080a07', boxShadow: '0 8px 32px rgba(34,197,94,.3)' }}>
      Open demo →
    </Link>
  )
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-center mb-10" style={{ color: '#f0f4ef' }}>{children}</h2>
}

const STEPS = [
  ['Deposit', 'Each holder adds a small amount of USDC. The pool tracks everyone’s share with a ccToken.'],
  ['Write', 'The pool holds the tokenized stock and writes one weekly call about 10% above the price.'],
  ['Share', 'The option premium is split by pool share. At expiry the call settles and the cycle restarts.'],
]

const RISKS = [
  ['Capped upside', 'Above the strike, the option buyer takes the extra gain.'],
  ['Falling prices', 'The premium is small. A sharp drop in the stock still loses money.'],
  ['Price feeds', 'A wrong price means a wrong settlement, so the design checks two sources.'],
  ['Regulation', 'A shared pool of tokenized stock may count as a regulated investment product.'],
]

export default function Landing() {
  return (
    <div style={{ background: '#080a07', color: '#e4e8df' }}>
      <header className="max-w-6xl mx-auto flex items-center justify-between px-5 h-16">
        <span className="flex items-center gap-2 font-black"><span className="text-xl">🍀</span>Clover</span>
        <a href="https://github.com/Tanawic/clover-demo" className="text-sm font-semibold hover:underline" style={{ color: '#c8cfc4' }}>GitHub</a>
      </header>

      <section className="relative overflow-hidden px-5 pt-16 pb-20 sm:pt-20 sm:pb-24 text-center"
        style={{ background: 'radial-gradient(ellipse 80% 75% at 50% 40%, rgba(34,197,94,.16), transparent 70%)' }}>
        <div aria-hidden className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(34,197,94,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(34,197,94,.06) 1px,transparent 1px)',
          backgroundSize: '56px 56px', maskImage: 'radial-gradient(ellipse 75% 75% at 50% 45%,black 20%,transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 75% at 50% 45%,black 20%,transparent 100%)' }} />
        <div className="relative">
          <p className="inline-block rounded-full px-4 py-1.5 text-xs font-bold mb-7" style={{ ...greenCard, color: '#4ade80' }}>
            Course prototype · simulated data
          </p>
          <h1 className="text-5xl sm:text-7xl font-black leading-[1.03] mb-6" style={{ color: '#f0f4ef', letterSpacing: '-0.04em' }}>
            Covered calls,<br /><span style={{ color: '#22c55e' }}>pooled together.</span>
          </h1>
          <p className="mx-auto max-w-xl text-base sm:text-lg leading-relaxed mb-9" style={{ color: MUTED }}>
            One US stock option contract covers 100 shares. Clover lets small holders of tokenized stocks combine their shares, write the call together and split the premium.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <DemoButton />
            <a href="#how" className="rounded-full px-7 py-3 text-sm font-semibold hover:bg-white/5" style={{ border: '1px solid rgba(255,255,255,.2)' }}>How it works</a>
          </div>
        </div>
      </section>

      <section className="px-5 py-20" style={{ background: '#0f120d' }}>
        <Heading>What a ccToken holds</Heading>
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 text-center">
          <div className="rounded-2xl px-8 py-6" style={greenCard}><p className="text-sm mb-1" style={{ color: '#86efac' }}>Pool share</p><p className="text-3xl font-black" style={{ color: '#4ade80' }}>ccTSLA</p></div>
          <span className="text-3xl" style={{ color: MUTED }}>=</span>
          <div className="rounded-2xl px-8 py-6" style={card}><p className="text-sm mb-1" style={{ color: MUTED }}>Tokenized stock</p><p className="text-3xl font-black">xTSLA</p></div>
          <span className="text-3xl" style={{ color: MUTED }}>−</span>
          <div className="rounded-2xl px-8 py-6" style={card}><p className="text-sm mb-1" style={{ color: MUTED }}>Sold every week</p><p className="text-3xl font-black">Call option</p></div>
        </div>
      </section>

      <section id="how" className="px-5 py-20">
        <Heading>How it works</Heading>
        <ol className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="rounded-2xl p-6" style={card}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full text-lg font-black mb-4" style={{ ...greenCard, color: '#4ade80' }}>{i + 1}</span>
              <h3 className="text-lg font-extrabold mb-2">{t}</h3>
              <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 py-20" style={{ background: '#0f120d' }}>
        <Heading>A little income for a capped gain</Heading>
        <div className="max-w-5xl mx-auto grid md:grid-cols-[3fr_2fr] gap-8 items-center">
          <figure className="rounded-2xl p-4 sm:p-6" style={card}>
            <figcaption className="text-sm font-bold mb-3">Profit per share at expiry ($)</figcaption>
            <PayoffChart />
          </figure>
          <div>
            <p className="text-sm mb-4" style={{ color: MUTED }}>Example: stock at $100, strike $110, premium $1 (sample value).</p>
            <table className="w-full text-sm">
              <thead><tr style={{ color: MUTED }}><th className="text-left font-semibold py-2">Price at expiry</th><th className="text-right font-semibold">Stock</th><th className="text-right font-semibold">Covered call</th></tr></thead>
              <tbody className="font-bold">
                {[['$90', '−$10', '−$9'], ['$100', '$0', '+$1'], ['$110', '+$10', '+$11'], ['$125', '+$25', '+$11']].map((r) => (
                  <tr key={r[0]} style={{ borderTop: '1px solid rgba(255,255,255,.1)' }}><td className="py-3 font-normal">{r[0]}</td><td className="text-right">{r[1]}</td><td className="text-right" style={{ color: '#4ade80' }}>{r[2]}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <Heading>Main risks</Heading>
        <dl className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-4">
          {RISKS.map(([t, d]) => (
            <div key={t} className="rounded-2xl p-6" style={card}><dt className="font-extrabold mb-1.5">{t}</dt><dd className="text-sm leading-relaxed" style={{ color: MUTED }}>{d}</dd></div>
          ))}
        </dl>
        <div className="flex justify-center mt-14"><DemoButton /></div>
      </section>

      <footer className="text-center text-xs px-5 py-8" style={{ color: MUTED, borderTop: '1px solid rgba(255,255,255,.08)' }}>
        Web3 course project, 2026. Simulated data. For demonstration only, not investment advice or an offer.
      </footer>
    </div>
  )
}
