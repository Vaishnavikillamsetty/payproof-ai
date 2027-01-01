import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  onNavMetrics?: () => void
}

/**
 * Top navigation bar — sticky, always visible.
 * IBM Plex Mono for the wordmark; Inter for sub-label.
 */
export default function NavBar({ children, onNavMetrics }: Props) {
  return (
    <nav
      style={{
        background: 'var(--color-ink-light)',
        borderBottom: '1px solid var(--color-ink-border)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        boxShadow: 'none',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><path d="M3 1h28v31l-4.700-3.500L21.700 32 17 28.500 12.300 32l-4.600-3.500L3 32z" fill="#2448d6" /><path d="M10 14.500l5 5 9-10" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span
              className="font-body"
              style={{
                fontSize: 21,
                fontWeight: 700,
                color: 'var(--color-white)',
              }}
            >
              PayProof{' '}
              <span style={{ color: 'var(--color-teal)' }}>AI</span>
            </span>
          </div>
        </div>

        {/* Right side nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {onNavMetrics && (
            <NavTextButton onClick={onNavMetrics} label="Metrics" />
          )}
          {/* Divider */}
          {onNavMetrics && (
            <div
              style={{
                width: 1,
                height: 20,
                background: 'var(--color-ink-border)',
                margin: '0 4px',
              }}
            />
          )}
          {children}
        </div>
      </div>
    </nav>
  )
}

function NavTextButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="font-mono"
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontSize: 14,
        fontWeight: 600,
        color: 'var(--color-slate)',
        padding: '6px 12px',
        borderRadius: 6,
        transition: 'color 0.15s ease, background 0.15s ease',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-white)'
        ;(e.currentTarget as HTMLButtonElement).style.background = 'var(--color-ink-mid)'
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-slate)'
        ;(e.currentTarget as HTMLButtonElement).style.background = 'transparent'
      }}
    >
      {label}
    </button>
  )
}
