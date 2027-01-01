import type { Case } from './types'
import { isValidAiRecommendation } from './components/SummaryStrip'

export const STAGES = [
  { id: 'opened', title: 'Opened', text: 'Claim received' },
  { id: 'evidence', title: 'Evidence', text: 'Payment, delivery, messages' },
  { id: 'checks', title: 'Checks', text: 'Rules, then AI' },
  { id: 'review', title: 'Human review', text: 'A person decides' },
  { id: 'decision', title: 'Decision', text: 'Saved to the audit log' },
] as const

export type StageId = (typeof STAGES)[number]['id']

const DECIDED = new Set(['decision_recorded', 'resolved', 'closed', 'won', 'lost'])
const NEEDS_EVIDENCE = new Set(['evidence_requested', 'request_more_evidence', 'weak_case'])

/** Where a case is on its way from claim to decision. */
export function caseStage(c: Pick<Case, 'status' | 'ai_recommendation'>): StageId {
  const status = (c.status || '').trim().toLowerCase()
  if (DECIDED.has(status)) return 'decision'
  if (NEEDS_EVIDENCE.has(status)) return 'evidence'
  if (status === 'investigating') return 'checks'
  if ((status === 'new' || status === 'open') && !isValidAiRecommendation(c.ai_recommendation)) return 'opened'
  return 'review'
}
