import { useState } from 'react'
import type { Claim, AuditEntry } from '../types'

interface Props {
  claims: Claim[]
  audit: AuditEntry[]
}

export default function ClaimList({ claims, audit }: Props) {
  if (claims.length === 0) {
    return <div className="font-body text-slate" style={{ fontStyle: 'italic', fontSize: 14 }}>No claims generated.</div>
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {claims.map((c) => (
        <ClaimRow key={c.id} claim={c} audit={audit} />
      ))}
    </div>
  )
}

function ClaimRow({ claim, audit }: { claim: Claim, audit: AuditEntry[] }) {
  const [expanded, setExpanded] = useState(false)
  
  // Try to find reasoning from audit log (if real AI was used)
  const auditEntry = audit.find(a => a.step === 'claim_verified' && a.detail?.claim === claim.claim_text)
  const reasoning = auditEntry?.detail?.reasoning as string | undefined

  let color = 'var(--color-slate)'
  if (claim.verdict === 'supported') color = 'var(--color-teal)'
  if (claim.verdict === 'contradicted') color = 'var(--color-red)'
  if (claim.verdict === 'unverifiable') color = 'var(--color-amber)'

  const isMock = audit.some(a => a.step === 'mock_investigation_mode')
  
  let sourceText = 'AI analysis'
  if (isMock) {
    if (claim.verdict === 'contradicted') sourceText = 'Merchant evidence'
    else if (claim.verdict === 'supported') sourceText = 'Verified source'
    else sourceText = 'AI analysis'
  }

  const verdictLabel = claim.verdict ? claim.verdict.toUpperCase() : 'PENDING'
  let icon = '?'
  if (claim.verdict === 'supported') icon = '✓'
  if (claim.verdict === 'contradicted') icon = '⚠'
  
  const formattedVerdict = claim.verdict ? `${icon} ${verdictLabel}` : 'PENDING'
  const pct = claim.confidence !== null ? `${Math.round(claim.confidence * 100)}%` : '—'

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <button 
        type="button" 
        onClick={() => setExpanded(!expanded)}
        style={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) auto',
          gap: 12,
          padding: '16px 20px',
          alignItems: 'center',
          background: expanded ? 'var(--color-ink)' : 'var(--color-ink-light)',
          border: 'none',
          borderBottom: expanded ? '1px solid var(--color-ink-border)' : 'none',
          cursor: 'pointer',
          textAlign: 'left',
          color: 'var(--color-white)',
          transition: 'background 0.15s ease',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, overflowWrap: 'anywhere' }}>
          <span className="font-mono text-slate" style={{ fontSize: 14 }}>Customer claim</span>
          <span className="font-body" style={{ fontSize: 14 }}>"{claim.claim_text}"</span>
        </div>
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
           <span className="font-mono text-slate" style={{ fontSize: 14 }}>Status</span>
           <span className="badge" style={{ background: `color-mix(in srgb, ${color} 15%, transparent)`, color: color, fontSize: 14, fontWeight: 600 }}>
             {formattedVerdict}
           </span>
        </div>
      </button>
      
      {expanded && (
        <div style={{ padding: '20px', background: 'var(--color-ink-light)', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {claim.verdict === 'contradicted' && (
            <div style={{ padding: '12px 16px', background: 'rgba(205, 32, 44, 0.1)', borderLeft: '3px solid var(--color-red)' }}>
              <div className="font-mono" style={{ color: 'var(--color-red)', fontSize: 14, marginBottom: 4 }}>Human review required</div>
              <div className="font-body text-white" style={{ fontSize: 15 }}>System detected a contradiction. Auto-resolution disabled.</div>
            </div>
          )}
          
          <div>
            <span className="font-mono text-slate" style={{ fontSize: 14, display: 'block', marginBottom: 4 }}>Evidence</span>
            <div className="font-body text-white" style={{ fontSize: 14 }}>
              {reasoning ? reasoning : (
                 claim.verdict === 'contradicted' ? 'Evidence found that directly contradicts the customer claim.' :
                 claim.verdict === 'supported' ? 'Verified evidence supports the customer claim.' :
                 'Insufficient evidence to confidently verify or contradict this claim.'
              )}
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: 32 }}>
            <div>
              <span className="font-mono text-slate" style={{ fontSize: 14, display: 'block', marginBottom: 4 }}>Source</span>
              <div className="font-mono text-white" style={{ fontSize: 14 }}>{sourceText}</div>
            </div>
            <div>
              <span className="font-mono text-slate" style={{ fontSize: 14, display: 'block', marginBottom: 4 }}>Confidence</span>
              <div className="font-mono text-white" style={{ fontSize: 14 }}>{pct}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
