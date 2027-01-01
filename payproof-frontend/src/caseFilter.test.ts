import { describe, expect, it } from 'vitest'
import { matchesFilter, type FilterValue } from './caseFilter'
import type { Case } from './types'

const match = (status: string, ai_recommendation: string, filter: FilterValue) =>
  matchesFilter({ status, ai_recommendation } as Case, filter)

describe('matchesFilter', () => {
  it('finds statuses the way the server sends them', () => {
    expect(match('EVIDENCE_REQUESTED', 'REQUEST_MORE_EVIDENCE', 'request_more_evidence')).toBe(true)
    expect(match('ESCALATED', 'ESCALATE', 'human_review')).toBe(true)
    expect(match('RESOLVED', 'CONTEST', 'closed')).toBe(true)
    expect(match('OPEN', 'CONTEST', 'strong_case')).toBe(true)
  })

  it('leaves out other cases', () => {
    expect(match('ESCALATED', 'ESCALATE', 'closed')).toBe(false)
    expect(match('OPEN', 'ESCALATE', 'strong_case')).toBe(false)
  })
})
