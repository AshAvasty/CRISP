import { useState } from 'react'
import {
  RadialBarChart, RadialBar, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts'
import { AlertTriangle, CheckCircle2, Database, TrendingDown, Shield, RotateCcw } from 'lucide-react'
import { qualityDimensions, feedAlerts, remediationQueue, domainQuality } from '../../data/qualityScores'
import { Card, StatCard } from '../../components/ui/Card'
import { Badge, statusBadge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Tabs } from '../../components/ui/Tabs'

const trendData = [
  { date: 'Jan', completeness: 91.2, validity: 97.4, consistency: 90.1 },
  { date: 'Feb', completeness: 92.1, validity: 97.8, consistency: 90.8 },
  { date: 'Mar', completeness: 93.4, validity: 98.0, consistency: 91.2 },
  { date: 'Apr', completeness: 93.8, validity: 97.9, consistency: 91.5 },
  { date: 'May', completeness: 94.2, validity: 98.1, consistency: 91.7 },
]

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'alerts', label: 'Alerts', count: feedAlerts.filter(a => a.status !== 'Resolved').length },
  { id: 'remediation', label: 'Remediation Queue', count: remediationQueue.filter(r => r.status === 'Pending').length },
  { id: 'domains', label: 'By Domain' },
]

function GaugeChart({ score, threshold, color }: { score: number; threshold: number; color: string }) {
  const data = [{ value: score, fill: color }]
  return (
    <div className="relative h-28">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart cx="50%" cy="80%" innerRadius="60%" outerRadius="90%" startAngle={180} endAngle={0} data={data} barSize={12}>
          <RadialBar dataKey="value" cornerRadius={6} background={{ fill: '#F3F4F6' }} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-end justify-center pb-2">
        <div className="text-center">
          <p className="text-xl font-bold text-gray-900">{score}%</p>
        </div>
      </div>
      {score < threshold && (
        <div className="absolute top-1 right-1">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
        </div>
      )}
    </div>
  )
}

export function QualityDashboard() {
  const [tab, setTab] = useState('overview')
  const [selected, setSelected] = useState<string[]>([])

  const colors = ['#2563EB', '#16A34A', '#D97706', '#7C3AED', '#0891B2']

  function toggleSelect(id: string) {
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Data Quality</h1>
        <p className="text-sm text-gray-500 mt-0.5">Monitor, detect, and remediate data quality issues across all feeds and domains</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Overall Quality" value="96.1%" sub="+0.8% this month" accent="green" icon={<CheckCircle2 className="h-5 w-5" />} />
        <StatCard label="Records Processed" value="1.88M" sub="Last 30 days" accent="blue" icon={<Database className="h-5 w-5" />} />
        <StatCard label="Active Alerts" value={feedAlerts.filter(a => a.status !== 'Resolved').length.toString()} sub="3 feeds affected" accent="amber" icon={<AlertTriangle className="h-5 w-5" />} />
        <StatCard label="Pending Remediation" value={remediationQueue.filter(r => r.status === 'Pending').length.toString()} sub="4 blocking records" accent="red" icon={<TrendingDown className="h-5 w-5" />} />
      </div>

      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      <div className="mt-5">
        {tab === 'overview' && (
          <div className="space-y-5">
            {/* Dimension gauges */}
            <div className="grid grid-cols-5 gap-4">
              {qualityDimensions.map((d, i) => (
                <Card key={d.name} className="text-center">
                  <GaugeChart score={d.score} threshold={d.threshold} color={colors[i]} />
                  <p className="text-xs font-semibold text-gray-700 mt-1">{d.name}</p>
                  <p className="text-xs text-gray-400">Threshold: {d.threshold}%</p>
                  <div className={`mt-1 text-xs font-medium ${d.score < d.threshold ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {d.change >= 0 ? '↑' : '↓'} {Math.abs(d.change)}%
                  </div>
                </Card>
              ))}
            </div>

            {/* Trend chart */}
            <Card>
              <p className="text-sm font-semibold text-gray-700 mb-4">Quality Trends — Last 5 Months</p>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
                    <defs>
                      {[['completeness', '#2563EB'], ['validity', '#16A34A'], ['consistency', '#D97706']].map(([k, c]) => (
                        <linearGradient key={k} id={`g-${k}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={c} stopOpacity={0.15} />
                          <stop offset="95%" stopColor={c} stopOpacity={0} />
                        </linearGradient>
                      ))}
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                    <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                    <YAxis domain={[88, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(v: number) => `${v}%`} />
                    <Area type="monotone" dataKey="completeness" stroke="#2563EB" fill="url(#g-completeness)" strokeWidth={2} dot={false} name="Completeness" />
                    <Area type="monotone" dataKey="validity" stroke="#16A34A" fill="url(#g-validity)" strokeWidth={2} dot={false} name="Validity" />
                    <Area type="monotone" dataKey="consistency" stroke="#D97706" fill="url(#g-consistency)" strokeWidth={2} dot={false} name="Consistency" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex gap-4 justify-center mt-2">
                {[['Completeness', '#2563EB'], ['Validity', '#16A34A'], ['Consistency', '#D97706']].map(([label, color]) => (
                  <div key={label} className="flex items-center gap-1.5 text-xs text-gray-500">
                    <div className="h-2 w-4 rounded-full" style={{ background: color }} />
                    {label}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {tab === 'alerts' && (
          <div className="space-y-3">
            {feedAlerts.map((alert) => (
              <Card key={alert.id}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      alert.severity === 'Critical' ? 'bg-red-100 text-red-600' :
                      alert.severity === 'Warning' ? 'bg-amber-100 text-amber-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      <AlertTriangle className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-gray-900">{alert.feed}</p>
                        <Badge variant={statusBadge(alert.severity)}>{alert.severity}</Badge>
                        <Badge variant="grey">{alert.type}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                      <p className="text-xs text-gray-400 mt-1">Detected: {new Date(alert.detectedAt).toLocaleString()} · {alert.recordsAffected.toLocaleString()} records affected</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={statusBadge(alert.status)}>{alert.status}</Badge>
                    <Button variant="outline" size="sm">Investigate</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {tab === 'remediation' && (
          <Card padding={false}>
            <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                {remediationQueue.length} records · {selected.length} selected
              </p>
              <div className="flex gap-2">
                {selected.length > 0 && (
                  <>
                    <Button variant="outline" size="sm" icon={<CheckCircle2 className="h-3.5 w-3.5" />}>Accept AI Suggestion</Button>
                    <Button variant="primary" size="sm" icon={<RotateCcw className="h-3.5 w-3.5" />}>Reprocess Selected</Button>
                  </>
                )}
              </div>
            </div>
            <div className="divide-y divide-gray-100">
              {remediationQueue.map((r) => (
                <div key={r.id} className={`flex items-start gap-4 px-5 py-4 ${selected.includes(r.id) ? 'bg-blue-50' : 'hover:bg-gray-50'} transition-colors`}>
                  <input
                    type="checkbox"
                    checked={selected.includes(r.id)}
                    onChange={() => toggleSelect(r.id)}
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-medium text-gray-900">{r.field}</p>
                      <Badge variant={statusBadge(r.severity)}>{r.severity}</Badge>
                      <Badge variant={statusBadge(r.status)}>{r.status}</Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{r.feed} {r.memberName !== 'N/A' ? `· ${r.memberName}` : ''}</p>
                    <p className="text-xs text-red-600 mt-1">{r.failureReason}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs">
                      <span className="text-gray-500">Raw: <span className="font-mono bg-red-50 text-red-700 px-1.5 py-0.5 rounded">{r.rawValue || 'null'}</span></span>
                      <span className="text-gray-400">→</span>
                      <span className="text-gray-500">Suggested: <span className="font-mono bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded">{r.suggestedValue}</span></span>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button variant="outline" size="sm">Accept</Button>
                    <Button variant="ghost" size="sm">Override</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {tab === 'domains' && (
          <Card padding={false}>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Domain</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wide">Completeness</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wide">Validity</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wide">Consistency</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wide">Freshness</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wide">Records</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wide">Failed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {domainQuality.map((d) => (
                  <tr key={d.domain} className="hover:bg-gray-50">
                    <td className="px-5 py-3.5 font-medium text-gray-900">{d.domain}</td>
                    {[d.completeness, d.validity, d.consistency, d.freshness].map((val, i) => (
                      <td key={i} className={`px-4 py-3.5 text-right font-semibold ${val < 93 ? 'text-amber-600' : 'text-emerald-600'}`}>{val}%</td>
                    ))}
                    <td className="px-4 py-3.5 text-right text-gray-600">{d.totalRecords.toLocaleString()}</td>
                    <td className="px-4 py-3.5 text-right">
                      <span className={`font-semibold ${d.failedRecords > 5000 ? 'text-red-600' : d.failedRecords > 1000 ? 'text-amber-600' : 'text-gray-600'}`}>
                        {d.failedRecords.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </div>
  )
}
