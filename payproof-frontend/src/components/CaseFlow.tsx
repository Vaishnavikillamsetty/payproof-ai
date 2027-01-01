import type { CSSProperties } from 'react'
import type { Case } from '../types'
import { caseStage, STAGES } from '../caseStage'

interface Props {
  title: string
  /** Shows how many of these cases are at each stage. */
  cases?: Case[]
  /** Shows how far this one case has come. */
  current?: Case
}

/** The path of a dispute, from the claim to the decision. */
export default function CaseFlow({ title, cases, current }: Props) {
  const reached = current ? STAGES.findIndex((s) => s.id === caseStage(current)) : -1

  return (
    <section className="card case-flow" aria-label={title}>
      <h2 className="font-mono case-flow-title">{title}</h2>
      <ol>
        {STAGES.map((stage, i) => {
          const count = cases?.filter((c) => caseStage(c) === stage.id).length
          const state = !current ? 'open' : i < reached ? 'done' : i === reached ? 'current' : 'next'
          // On the overview every line moves. For one case, only the step that is still ahead does.
          const moving = current ? i === reached : true
          return (
            <li
              key={stage.id}
              data-state={state}
              aria-current={state === 'current' ? 'step' : undefined}
              style={{ '--step': i } as CSSProperties}
            >
              <span className="case-flow-node font-mono">{count ?? i + 1}</span>
              {i < STAGES.length - 1 && (
                <span className="case-flow-line" aria-hidden="true">
                  {moving && <span className="case-flow-dot" />}
                </span>
              )}
              <strong>{stage.title}</strong>
              <span className="case-flow-text">{stage.text}</span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
