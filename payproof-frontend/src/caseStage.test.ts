import { describe, expect, it } from 'vitest'
import { caseStage } from './caseStage'
import type { Case } from './types'

const stage = (status: string, ai_recommendation: string | null = null) =>
  caseStage({ status, ai_recommendation } as Case)

describe('caseStage', () => {
  it('follows a case from claim to decision', () => {
    expect(stage('new')).toBe('opened')
    expect(stage('investigating')).toBe('checks')
    expect(stage('OPEN', 'CONTEST')).toBe('review')
    expect(stage('DECISION_RECORDED', 'CONTEST')).toBe('decision')
    expect(stage('CLOSED', 'CONTEST')).toBe('decision')
  })

  it('sends a case back when more evidence is requested', () => {
    expect(stage('EVIDENCE_REQUESTED', 'REQUEST_MORE_EVIDENCE')).toBe('evidence')
  })

  it('keeps escalated cases with a person', () => {
    expect(stage('ESCALATED', 'ESCALATE')).toBe('review')
  })
})
