import type { Case, CaseStatus } from './types'

export type FilterValue = CaseStatus | 'all'

const GROUPS: Partial<Record<FilterValue, string[]>> = {
  strong_case: ['strong_case', 'accept', 'contest', 'pending_review'],
  human_review: ['human_review', 'escalate', 'escalated'],
  request_more_evidence: ['request_more_evidence', 'evidence_requested', 'weak_case'],
  investigating: ['investigating', 'new', 'under_review', 'action_required'],
  closed: ['closed', 'resolved', 'won', 'lost'],
}

/** The server sends statuses in capitals, such as EVIDENCE_REQUESTED, so case is ignored here. */
export function matchesFilter(c: Pick<Case, 'status' | 'ai_recommendation'>, filter: FilterValue): boolean {
  if (filter === 'all') return true
  const status = (c.status || '').trim().toLowerCase()
  const recommendation = (c.ai_recommendation || '').trim().toLowerCase()

  // An open case with a contest or approve recommendation has no status of its own.
  if (filter === 'strong_case' && ['open', 'decision_recorded'].includes(status)) {
    return ['contest', 'approve'].includes(recommendation)
  }
  return GROUPS[filter]?.includes(status) ?? status === filter
}
