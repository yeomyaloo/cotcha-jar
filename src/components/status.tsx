import { Badge, type Tone } from './ui'
import type { JobStatus, NodeStatus, ReviewDecision } from '../api/types'

const JOB: Record<JobStatus, [string, Tone]> = {
  PENDING: ['대기', 'gray'],
  RUNNING: ['진행 중', 'blue'],
  WAITING_APPROVAL: ['승인 대기', 'purple'],
  DONE: ['완료', 'green'],
  STOPPED: ['중단', 'yellow'],
  FAILED: ['실패', 'red'],
}

export function JobStatusBadge({ status }: { status: JobStatus }) {
  const [label, tone] = JOB[status] ?? [status, 'gray']
  return <Badge tone={tone}>{label}</Badge>
}

const INTENTION: Partial<Record<NodeStatus, [string, Tone]>> = {
  OPEN: ['대기', 'gray'],
  CLAIMED: ['조사 중', 'blue'],
  DONE: ['완료', 'green'],
  FAILED: ['실패', 'red'],
  SKIPPED: ['사람이 뺌', 'gray'],
}

export function IntentionStatusBadge({ status }: { status: NodeStatus }) {
  const [label, tone] = INTENTION[status] ?? [status, 'gray']
  return <Badge tone={tone}>{label}</Badge>
}

/** 발견의 검증 담당 판정 */
const VERDICT: Partial<Record<NodeStatus, [string, Tone]>> = {
  OPEN: ['검증 대기', 'gray'],
  CONFIRMED: ['확정', 'red'],
  REJECTED: ['기각 (오탐)', 'green'],
  UNCERTAIN: ['판단 불가', 'yellow'],
}

export function VerdictBadge({ status }: { status: NodeStatus }) {
  const [label, tone] = VERDICT[status] ?? [status, 'gray']
  return <Badge tone={tone}>{label}</Badge>
}

const SEVERITY: Record<string, [string, Tone]> = {
  critical: ['치명', 'red'],
  high: ['높음', 'orange'],
  medium: ['중간', 'yellow'],
  low: ['낮음', 'blue'],
  info: ['정보', 'gray'],
}

export const SEVERITY_ORDER = ['critical', 'high', 'medium', 'low', 'info']

export function SeverityBadge({ severity }: { severity?: string | null }) {
  if (!severity) return null
  const [label, tone] = SEVERITY[severity] ?? [severity, 'gray']
  return <Badge tone={tone}>심각도 {label}</Badge>
}

export const REVIEW_LABELS: Record<ReviewDecision, string> = {
  ACCEPTED: '취약점 인정',
  FALSE_POSITIVE: '오탐',
  FIXED: '조치 완료',
  WONT_FIX: '위험 수용',
}

const REVIEW_TONES: Record<ReviewDecision, Tone> = {
  ACCEPTED: 'red',
  FALSE_POSITIVE: 'green',
  FIXED: 'green',
  WONT_FIX: 'yellow',
}

export function ReviewBadge({ decision }: { decision?: ReviewDecision }) {
  if (!decision) return <Badge>사람 검토 전</Badge>
  return <Badge tone={REVIEW_TONES[decision]}>검토: {REVIEW_LABELS[decision]}</Badge>
}

const CATEGORY_TONES: Record<string, Tone> = {
  SQL: 'red',
  COMMAND: 'red',
  BACKDOOR: 'red',
  LISTENER: 'orange',
  EXPOSED_PORT: 'orange',
  DESERIALIZATION: 'red',
  CODE_INJECTION: 'red',
  EXPRESSION_INJECTION: 'orange',
  NOSQL_INJECTION: 'orange',
  PROTOTYPE_POLLUTION: 'orange',
  PATH: 'orange',
  SSRF: 'orange',
  JNDI: 'orange',
  XXE: 'orange',
  XSS: 'orange',
  OPEN_REDIRECT: 'yellow',
  HARDCODED_SECRET: 'red',
  TOKEN_STORAGE: 'yellow',
  POSTMESSAGE: 'yellow',
  WEAK_CRYPTO: 'yellow',
  WEAK_RANDOM: 'yellow',
  IDOR: 'purple',
}

const LANGUAGES: Record<string, [string, Tone]> = {
  java: ['Java', 'orange'],
  python: ['Python', 'blue'],
  kotlin: ['Kotlin', 'purple'],
  node: ['Node.js', 'green'],
  go: ['Go', 'blue'],
  php: ['PHP', 'purple'],
  ruby: ['Ruby', 'red'],
  csharp: ['C#', 'purple'],
  javascript: ['JS/TS', 'yellow'],
}

/** 언어 하나 (java → Java). 모르는 값은 그대로 */
export function LanguageBadge({ language }: { language: string }) {
  const [label, tone] = LANGUAGES[language] ?? [language, 'gray' as Tone]
  return <Badge tone={tone}>{label}</Badge>
}

/** 프로젝트 언어 (예: "java,python") 를 언어마다 배지로 */
export function LanguageBadges({ language }: { language: string | null | undefined }) {
  const languages = (language ?? '').split(',').map((l) => l.trim()).filter(Boolean)
  if (languages.length === 0) return null
  return (
    <span className="inline-flex flex-wrap gap-1">
      {languages.map((l) => <LanguageBadge key={l} language={l} />)}
    </span>
  )
}

export function CategoryBadge({ category, cwe }: { category: string; cwe?: string }) {
  return (
    <Badge tone={CATEGORY_TONES[category] ?? 'gray'}>
      {category}
      {cwe && <span className="ml-1 opacity-70">{cwe}</span>}
    </Badge>
  )
}
