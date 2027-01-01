/** The opening picture of the case list. It is drawn in SVG and moved by index.css. */
export default function EvidenceDesk() {
  const slips = [
    { x: 20, name: 'Payment', lines: [92, 60, 78], color: '#8fb4ff' },
    { x: 200, name: 'Delivery', lines: [70, 92, 54], color: '#ffb08a' },
    { x: 380, name: 'Messages', lines: [84, 48, 90], color: '#a9e2f5' },
  ]
  return (
    <section className="desk">
      <div className="desk-inner">
        <div>
          <h1>Check the proof before you answer the dispute.</h1>
          <p>PayProof gathers the payment, delivery and message records, tests the customer&rsquo;s claim against them, and leaves the decision to a person.</p>
        </div>
        <svg viewBox="0 0 560 330" role="img" aria-label="Three records are scanned, ticked and stamped as checked">
          {slips.map((slip, i) => (
            <g key={slip.name} className={`slip-${i + 1}`}>
              <g transform={`translate(${slip.x} ${[46, 20, 54][i]}) rotate(${[-4, 2, 5][i]} 78 110)`}>
                <path d="M0 0H156V222L143 212 130 222 117 212 104 222 91 212 78 222 65 212 52 222 39 212 26 222 13 212 0 222Z" fill="#fff" />
                <rect width="156" height="44" fill={slip.color} />
                <text x="14" y="29" fill="#0d1b26" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="19">{slip.name}</text>
                {slip.lines.map((w, n) => <rect key={n} x="14" y={66 + n * 24} width={w} height="9" rx="4.5" fill="#b5c7d1" />)}
                <circle cx="120" cy="166" r="21" fill="#2448d6" />
                <path className={`tick tick-${i + 1}`} d="M110 167l8 8 14-17" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          ))}
          <g className="scan">
            <rect x="0" y="0" width="34" height="312" fill="#ff4a36" opacity="0.28" />
            <rect x="32" y="-8" width="5" height="328" rx="2.500" fill="#ff4a36" />
          </g>
          <g className="seal">
            <rect x="146" y="206" width="270" height="86" rx="10" fill="#0d1b26" stroke="#ff4a36" strokeWidth="7" />
            <text x="281" y="263" textAnchor="middle" fill="#ff4a36" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="39">Checked</text>
          </g>
        </svg>
      </div>
    </section>
  )
}
