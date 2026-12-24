export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: '#f7f8f7', color: '#0e0f0c', minHeight: '100vh' }}>
      <div className="text-center text-xs font-semibold px-4 py-2" style={{ background: '#fef3c7', color: '#78350f' }}>
        Prototype · simulated data · no real wallet or funds
      </div>
      {children}
      <footer className="text-center text-xs px-4 py-8" style={{ color: '#6b7280' }}>
        Web3 course project, 2026. For demonstration only, not investment advice or an offer.
      </footer>
    </div>
  )
}
