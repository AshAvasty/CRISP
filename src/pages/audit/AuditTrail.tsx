import { useState } from 'react'
import { Shield, Search, Filter, Download, ExternalLink, ChevronDown } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { Badge, statusBadge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Tabs } from '../../components/ui/Tabs'

const AUDIT_EVENTS = [
  { id: 'ae001', ts: '2025-05-31 09:14:22', user: 'Jordan Mills', action: 'Case Updated', object: 'CASE-2025-014421', detail: 'Status changed: Open → In Progress', category: 'Case', before: 'Open', after: 'In Progress', ip: '10.21.4.88' },
  { id: 'ae002', ts: '2025-05-31 08:44:01', user: 'System (Batch)', action: 'Communication Sent', object: 'c012 — EOB Lab Work', detail: 'EOB delivered to member portal for Robert Fitzgerald', category: 'Communication', before: null, after: 'Delivered', ip: 'system' },
  { id: 'ae003', ts: '2025-05-30 16:30:00', user: 'Sandra Kim', action: 'Consent Updated', object: 'H-482910 — Margaret Thornton', detail: 'Marketing opt-out recorded via inbound call', category: 'Consent', before: 'Active', after: 'Opt-Out', ip: '10.21.4.55' },
  { id: 'ae004', ts: '2025-05-30 14:12:55', user: 'Rachel Odom', action: 'Template Published', object: 'TPL-ANOC-PPO v1.0.2026', detail: 'Annual Notice of Change template approved and published to production', category: 'Content', before: 'Draft', after: 'Published', ip: '10.21.4.72' },
  { id: 'ae005', ts: '2025-05-29 11:00:00', user: 'Marcus Webb', action: 'Record Corrected', object: 'Remediation r005 — Amir Hassan', detail: 'Effective date corrected: 2024-06-01 → 2024-07-01', category: 'Data Quality', before: '2024-06-01', after: '2024-07-01', ip: '10.21.4.91' },
  { id: 'ae006', ts: '2025-05-28 09:30:00', user: 'Compliance Team', action: 'Content Approved', object: 'DENIAL-v2.1.0', detail: 'Denial letter template approved by legal and compliance reviewers', category: 'Content', before: 'Under Review', after: 'Approved', ip: 'system' },
  { id: 'ae007', ts: '2025-05-27 15:45:00', user: 'Marcus Webb', action: 'Case Created', object: 'CASE-2025-019311', detail: 'Portal access escalation created for Dorothy Chambers', category: 'Case', before: null, after: 'Open', ip: '10.21.4.91' },
  { id: 'ae008', ts: '2025-05-26 11:20:00', user: 'System (Validation)', action: 'Record Quarantined', object: 'Claims Feed — CLM-BATCH-0531', detail: 'NPI validation failure for rendering_npi on claim for Patricia Nguyen', category: 'Data Quality', before: 'Inbound', after: 'Quarantined', ip: 'system' },
]

const EVIDENCE_PACK = {
  commId: 'c002',
  subject: 'Denial Letter — Physical Therapy Authorization',
  member: 'Margaret Thornton',
  chain: [
    { step: 1, label: 'Data Ingestion', detail: 'Member record H-482910 validated against member schema v3.2', status: 'Pass', ts: '2025-04-19 22:01:00', actor: 'Ingestion Engine' },
    { step: 2, label: 'Data Validation', detail: 'All required fields present · Address CASS-verified · NPI validated', status: 'Pass', ts: '2025-04-19 22:01:04', actor: 'Validation Engine' },
    { step: 3, label: 'Consent Check', detail: 'HIPAA authorization active · Mail channel consent valid', status: 'Pass', ts: '2025-04-20 06:44:11', actor: 'Consent Engine' },
    { step: 4, label: 'Content Version', detail: 'Template DENIAL-v2.1.0 selected · Approved 2025-04-01 by Compliance Team', status: 'Pass', ts: '2025-04-20 06:44:12', actor: 'Content Engine' },
    { step: 5, label: 'Composition', detail: 'Document assembled with claim ref CLM-2025-041109 · PDF/UA generated', status: 'Pass', ts: '2025-04-20 06:44:18', actor: 'Composition Engine' },
    { step: 6, label: 'Approval Gate', detail: 'Auto-approved via Medical Review Board approval on PA class · No manual review required', status: 'Pass', ts: '2025-04-20 06:44:19', actor: 'Approval Engine' },
    { step: 7, label: 'Delivery', detail: 'Sent via USPS First Class · NCOA pre-screened · Delivery confirmed 04/23/2025', status: 'Pass', ts: '2025-04-20 07:00:00', actor: 'Output Management' },
  ],
}

const TABS = [
  { id: 'audit', label: 'Audit Log' },
  { id: 'evidence', label: 'Regulatory Evidence Pack' },
]

export function AuditTrail() {
  const [tab, setTab] = useState('audit')
  const [filter, setFilter] = useState('')

  const filtered = AUDIT_EVENTS.filter((e) =>
    !filter || e.category === filter || e.action.includes(filter) || e.user.includes(filter)
  )

  const categories = [...new Set(AUDIT_EVENTS.map((e) => e.category))]

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Audit & Compliance</h1>
        <p className="text-sm text-gray-500 mt-0.5">Tamper-evident audit log and regulatory evidence packs for every action and communication</p>
      </div>

      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      <div className="mt-5">
        {tab === 'audit' && (
          <>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input placeholder="Search audit events…" className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-blue-400" />
              </div>
              <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border border-gray-200 bg-white py-2 pl-3 pr-8 text-sm text-gray-700 focus:outline-none focus:border-blue-400">
                <option value="">All Categories</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <Button variant="outline" size="sm" icon={<Download className="h-3.5 w-3.5" />}>Export</Button>
            </div>

            <Card padding={false}>
              <div className="divide-y divide-gray-100">
                {filtered.map((e) => (
                  <div key={e.id} className="flex items-start gap-4 px-5 py-4 hover:bg-gray-50 transition-colors">
                    <div className="text-xs text-gray-400 font-mono shrink-0 w-32 pt-0.5">{e.ts.split(' ')[1]}<br/><span className="text-gray-300">{e.ts.split(' ')[0]}</span></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-medium text-gray-900">{e.action}</p>
                        <Badge variant="grey" size="sm">{e.category}</Badge>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{e.detail}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Object: <span className="font-mono text-gray-600">{e.object}</span></p>
                    </div>
                    <div className="text-right shrink-0 space-y-1">
                      <p className="text-xs font-medium text-gray-700">{e.user}</p>
                      <p className="text-xs text-gray-400 font-mono">{e.ip}</p>
                      {e.before !== null && (
                        <div className="flex items-center gap-1 text-xs justify-end">
                          <span className="bg-red-50 text-red-600 px-1 rounded font-mono">{e.before}</span>
                          <span className="text-gray-300">→</span>
                          <span className="bg-emerald-50 text-emerald-600 px-1 rounded font-mono">{e.after}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </>
        )}

        {tab === 'evidence' && (
          <div className="space-y-5">
            {/* Comm selector */}
            <Card>
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-semibold text-gray-700">Communication</p>
                <Button variant="outline" size="sm" icon={<ChevronDown className="h-3.5 w-3.5" />}>Select Communication</Button>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-gray-50 px-4 py-3 mt-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                  <Shield className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{EVIDENCE_PACK.subject}</p>
                  <p className="text-xs text-gray-500">Member: {EVIDENCE_PACK.member} · Comm ID: {EVIDENCE_PACK.commId}</p>
                </div>
                <Button variant="outline" size="sm" icon={<Download className="h-3.5 w-3.5" />} className="ml-auto">Download Pack</Button>
              </div>
            </Card>

            {/* Provenance chain */}
            <Card>
              <p className="text-sm font-semibold text-gray-700 mb-4">Full Provenance Chain</p>
              <div className="space-y-0">
                {EVIDENCE_PACK.chain.map((step, i) => (
                  <div key={step.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                        {step.step}
                      </div>
                      {i < EVIDENCE_PACK.chain.length - 1 && <div className="w-px flex-1 bg-emerald-100 my-1" />}
                    </div>
                    <div className="pb-5 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-gray-900">{step.label}</p>
                          <Badge variant="green" size="sm">{step.status}</Badge>
                        </div>
                        <p className="text-xs text-gray-400 font-mono shrink-0">{step.ts}</p>
                      </div>
                      <p className="text-xs text-gray-600 mt-0.5">{step.detail}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Actor: {step.actor}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-3 border border-emerald-200">
                <ExternalLink className="h-4 w-4 text-emerald-600" />
                <p className="text-sm font-medium text-emerald-800">All 7 provenance checkpoints passed. This communication is fully auditable and reproducible.</p>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
