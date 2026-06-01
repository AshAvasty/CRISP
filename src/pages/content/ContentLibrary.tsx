import { useState } from 'react'
import { BookOpen, Search, GitBranch, Clock, Users, CheckCircle2, AlertTriangle, Eye } from 'lucide-react'
import { Card } from '../../components/ui/Card'
import { Badge, statusBadge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'

const CONTENT = [
  { id: 'comp001', name: 'HIPAA Notice of Privacy Practices', type: 'Disclosure', status: 'Published', version: 'v4.2.0', usedIn: 47, lastModified: '2025-03-01', approvedBy: 'Legal & Compliance', readability: 8.2, owner: 'Compliance Team', tags: ['Required', 'Regulatory', 'All Plans'] },
  { id: 'comp002', name: 'EOB — PPO Standard Explanation', type: 'Template', status: 'Published', version: 'v3.4.1', usedIn: 12, lastModified: '2025-04-15', approvedBy: 'Compliance Team', readability: 7.4, owner: 'CCM Operations', tags: ['PPO', 'EOB', 'Claims'] },
  { id: 'comp003', name: 'Denial Letter — Prior Auth Required', type: 'Template', status: 'Published', version: 'v2.1.0', usedIn: 8, lastModified: '2025-04-01', approvedBy: 'Medical Review Board', readability: 6.9, owner: 'Clinical Operations', tags: ['Denial', 'Clinical', 'Regulatory'] },
  { id: 'comp004', name: 'Annual Notice of Change — PPO', type: 'Template', status: 'Draft', version: 'v1.0.2026-draft', usedIn: 0, lastModified: '2025-05-28', approvedBy: null, readability: 8.8, owner: 'Regulatory Affairs', tags: ['ANOC', 'Annual', 'PPO'] },
  { id: 'comp005', name: 'Welcome Kit — HMO Spanish', type: 'Template', status: 'Published', version: 'v2.0.ES', usedIn: 3, lastModified: '2024-12-10', approvedBy: 'Member Experience', readability: 7.1, owner: 'Member Experience', tags: ['Welcome', 'Spanish', 'HMO'] },
  { id: 'comp006', name: 'Medicare Part D Formulary Change Notice', type: 'Clause', status: 'Under Review', version: 'v1.1.2026', usedIn: 21, lastModified: '2025-05-20', approvedBy: null, readability: 7.9, owner: 'Pharmacy Programs', tags: ['Medicare', 'Part D', 'Regulatory'] },
  { id: 'comp007', name: 'Care Gap Alert — Diabetic Eye Exam', type: 'Template', status: 'Published', version: 'v1.2.0', usedIn: 5, lastModified: '2025-01-15', approvedBy: 'Clinical Programs', readability: 9.1, owner: 'Clinical Programs', tags: ['Care Gap', 'HEDIS', 'Diabetes'] },
  { id: 'comp008', name: 'Standard Grievance Procedure Notice', type: 'Clause', status: 'Published', version: 'v3.0.0', usedIn: 34, lastModified: '2025-01-01', approvedBy: 'Legal & Compliance', readability: 6.5, owner: 'Compliance Team', tags: ['Grievance', 'Required', 'Regulatory'] },
]

const typeIcon: Record<string, string> = { Template: '📄', Clause: '📎', Disclosure: '⚖️' }

export function ContentLibrary() {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<string | null>(null)

  const filtered = CONTENT.filter((c) =>
    !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  )

  const detail = CONTENT.find((c) => c.id === selected)

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Content Library</h1>
        <p className="text-sm text-gray-500 mt-0.5">Single-source component library — author once, deliver everywhere</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Components', value: CONTENT.length, sub: '3 pending review' },
          { label: 'Templates Published', value: CONTENT.filter(c => c.status === 'Published').length, sub: 'In production' },
          { label: 'Under Review', value: CONTENT.filter(c => c.status === 'Under Review' || c.status === 'Draft').length, sub: 'Awaiting approval' },
          { label: 'Avg Readability', value: (CONTENT.reduce((s, c) => s + c.readability, 0) / CONTENT.length).toFixed(1), sub: 'Grade level (lower = easier)' },
        ].map((s) => (
          <Card key={s.label}>
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{s.label}</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.sub}</p>
          </Card>
        ))}
      </div>

      <div className="flex gap-5">
        {/* List */}
        <div className="flex-1 min-w-0">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search components, tags…" className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-blue-400" />
          </div>
          <Card padding={false}>
            <div className="divide-y divide-gray-100">
              {filtered.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelected(c.id === selected ? null : c.id)}
                  className={`w-full flex items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-gray-50 ${selected === c.id ? 'bg-blue-50 border-l-2 border-blue-700' : ''}`}
                >
                  <span className="text-xl shrink-0 mt-0.5">{typeIcon[c.type] || '📄'}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-gray-900">{c.name}</p>
                      <Badge variant={c.status === 'Published' ? 'green' : c.status === 'Under Review' ? 'amber' : 'grey'} size="sm">{c.status}</Badge>
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                      <span className="font-mono">{c.version}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{c.usedIn} uses</span>
                      <span>·</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{c.lastModified}</span>
                    </div>
                    <div className="flex gap-1 mt-1.5 flex-wrap">
                      {c.tags.slice(0, 3).map((t) => <Badge key={t} variant="grey" size="sm">{t}</Badge>)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Detail panel */}
        {detail && (
          <div className="w-72 shrink-0">
            <Card>
              <div className="flex items-start justify-between mb-3">
                <p className="text-sm font-semibold text-gray-900">{detail.name}</p>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Details</p>
                  <dl className="space-y-1.5">
                    {[
                      ['Type', detail.type],
                      ['Status', detail.status],
                      ['Version', detail.version],
                      ['Owner', detail.owner],
                      ['Readability', `Grade ${detail.readability}`],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between text-xs">
                        <dt className="text-gray-500">{k}</dt>
                        <dd className="font-medium text-gray-900">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Approval</p>
                  <div className="flex items-center gap-1.5 text-xs">
                    {detail.approvedBy ? (
                      <><CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /><span className="text-gray-700">{detail.approvedBy}</span></>
                    ) : (
                      <><AlertTriangle className="h-3.5 w-3.5 text-amber-500" /><span className="text-amber-600">Pending approval</span></>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Used In ({detail.usedIn} templates)</p>
                  <div className="space-y-1">
                    {detail.usedIn > 0 ? ['EOB PPO', 'Denial Standard', 'Annual Renewal Pack'].slice(0, 3).map((t) => (
                      <div key={t} className="text-xs text-gray-600 flex items-center gap-1.5">
                        <BookOpen className="h-3 w-3 text-gray-400" />{t}
                      </div>
                    )) : <p className="text-xs text-gray-400">No templates yet (draft)</p>}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Version History</p>
                  <div className="space-y-1">
                    {[detail.version, 'v' + (parseFloat(detail.version.replace('v', '')) - 0.1).toFixed(1) + '.0'].map((v, i) => (
                      <div key={v} className="flex items-center gap-2 text-xs">
                        <GitBranch className="h-3 w-3 text-gray-400" />
                        <span className="font-mono text-gray-600">{v}</span>
                        {i === 0 && <Badge variant="blue" size="sm">current</Badge>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <Button variant="primary" size="sm" className="w-full">Edit Component</Button>
                <Button variant="outline" size="sm" className="w-full">View Diff</Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
