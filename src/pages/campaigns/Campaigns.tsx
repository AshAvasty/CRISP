import { useState } from 'react'
import { Megaphone, TrendingUp, Users, Mail, Plus, ChevronRight, Layers, Filter } from 'lucide-react'
import { campaigns, audienceSegments } from '../../data/campaigns'
import { Card, StatCard } from '../../components/ui/Card'
import { Badge, statusBadge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Tabs } from '../../components/ui/Tabs'

const TABS = [
  { id: 'campaigns', label: 'Campaigns', count: campaigns.length },
  { id: 'segments', label: 'Audience Segments', count: audienceSegments.length },
]

const channelColors: Record<string, string> = {
  Email: 'bg-blue-100 text-blue-700',
  Mail: 'bg-gray-100 text-gray-700',
  SMS: 'bg-emerald-100 text-emerald-700',
  Portal: 'bg-purple-100 text-purple-700',
  'Multi-Channel': 'bg-orange-100 text-orange-700',
}

export function Campaigns() {
  const [tab, setTab] = useState('campaigns')

  const active = campaigns.filter((c) => c.status === 'Active')
  const totalSent = campaigns.reduce((s, c) => s + c.sent, 0)
  const totalResponded = campaigns.reduce((s, c) => s + c.responded, 0)

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Campaigns</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage outreach campaigns, audience segments, and journey orchestration</p>
        </div>
        <Button variant="primary" size="md" icon={<Plus className="h-4 w-4" />}>New Campaign</Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Active Campaigns" value={active.length} sub="Currently running" accent="green" icon={<Megaphone className="h-5 w-5" />} />
        <StatCard label="Total Sent" value={totalSent.toLocaleString()} sub="Last 12 months" accent="blue" icon={<Mail className="h-5 w-5" />} />
        <StatCard label="Response Rate" value={`${((totalResponded / totalSent) * 100).toFixed(1)}%`} sub="Across all campaigns" accent="blue" icon={<TrendingUp className="h-5 w-5" />} />
        <StatCard label="Audience Segments" value={audienceSegments.length} sub="Ready to target" accent="blue" icon={<Users className="h-5 w-5" />} />
      </div>

      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      <div className="mt-5">
        {tab === 'campaigns' && (
          <div className="space-y-4">
            {campaigns.map((c) => {
              const goalPct = Math.min(100, Math.round((c.goalCurrent / c.goalTarget) * 100))
              const openRate = c.sent > 0 ? Math.round((c.opened / c.sent) * 100) : 0
              return (
                <Card key={c.id}>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <Megaphone className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900">{c.name}</h3>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <Badge variant={statusBadge(c.status)} dot>{c.status}</Badge>
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${channelColors[c.channel] || 'bg-gray-100 text-gray-700'}`}>{c.channel}</span>
                            <Badge variant="grey">{c.type}</Badge>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs text-gray-500">{c.startDate} — {c.endDate}</p>
                          <p className="text-xs text-gray-400 mt-0.5">Owner: {c.owner}</p>
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-gray-400">Reach</p>
                          <p className="text-sm font-semibold text-gray-900">{c.estimatedReach.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Sent</p>
                          <p className="text-sm font-semibold text-gray-900">{c.sent.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Open Rate</p>
                          <p className={`text-sm font-semibold ${openRate > 50 ? 'text-emerald-600' : openRate > 30 ? 'text-amber-600' : 'text-gray-900'}`}>{c.sent > 0 ? `${openRate}%` : '—'}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Responded</p>
                          <p className="text-sm font-semibold text-blue-600">{c.responded.toLocaleString()}</p>
                        </div>
                      </div>

                      {/* Goal progress */}
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                          <span>Goal: {c.goal}</span>
                          <span className={`font-semibold ${goalPct >= 100 ? 'text-emerald-600' : goalPct >= 60 ? 'text-blue-600' : 'text-amber-600'}`}>{c.goalCurrent.toLocaleString()} / {c.goalTarget.toLocaleString()} ({goalPct}%)</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-gray-100">
                          <div
                            className={`h-1.5 rounded-full transition-all ${goalPct >= 100 ? 'bg-emerald-500' : goalPct >= 60 ? 'bg-blue-600' : 'bg-amber-500'}`}
                            style={{ width: `${goalPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" icon={<ChevronRight className="h-4 w-4" />} />
                  </div>
                </Card>
              )
            })}
          </div>
        )}

        {tab === 'segments' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <Button variant="outline" size="sm" icon={<Filter className="h-3.5 w-3.5" />}>Add Filter</Button>
              <Button variant="primary" size="sm" icon={<Plus className="h-3.5 w-3.5" />}>New Segment</Button>
            </div>
            {audienceSegments.map((s) => (
              <Card key={s.id}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-700 shrink-0">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{s.name}</p>
                      <div className="flex gap-1.5 mt-1.5 flex-wrap">
                        {s.filters.map((f) => (
                          <span key={f} className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-mono">{f}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-2xl font-bold text-blue-700">{s.count.toLocaleString()}</p>
                    <p className="text-xs text-gray-400">members</p>
                    <Button variant="outline" size="sm" className="mt-2">Use in Campaign</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
