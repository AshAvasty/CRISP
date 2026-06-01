import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Phone, Mail, MapPin, Shield, Building2, UserCheck,
  AlertTriangle, CheckCircle2, Clock, Send, RefreshCw, FileText, ChevronRight
} from 'lucide-react'
import { getMemberById } from '../../data/members'
import { getCommunicationsByMemberId } from '../../data/communications'
import { getCasesByMemberId } from '../../data/cases'
import { Card } from '../../components/ui/Card'
import { Badge, statusBadge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Tabs } from '../../components/ui/Tabs'

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'communications', label: 'Communications' },
  { id: 'cases', label: 'Cases' },
  { id: 'consents', label: 'Consents & Preferences' },
]

export function Customer360() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [tab, setTab] = useState('overview')

  const member = getMemberById(id!)
  if (!member) return <div className="p-6 text-gray-500">Member not found.</div>

  const comms = getCommunicationsByMemberId(member.id)
  const cases = getCasesByMemberId(member.id)
  const openCases = cases.filter((c) => c.status !== 'Closed')

  const tabsWithCounts = TABS.map((t) => ({
    ...t,
    count: t.id === 'communications' ? comms.length : t.id === 'cases' ? cases.length : undefined,
  }))

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Back */}
      <button onClick={() => navigate('/customers')} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-5">
        <ArrowLeft className="h-4 w-4" /> Members
      </button>

      {/* Profile Header */}
      <Card className="mb-5">
        <div className="flex items-start gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-xl font-bold text-white shadow-sm">
            {member.firstName[0]}{member.lastName[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{member.firstName} {member.lastName}</h1>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  <span className="text-sm text-gray-500 font-mono">{member.memberId}</span>
                  <Badge variant={statusBadge(member.membershipStatus)} dot>{member.membershipStatus}</Badge>
                  {member.tags.map((t) => <Badge key={t} variant="grey">{t}</Badge>)}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="outline" size="sm" icon={<Send className="h-3.5 w-3.5" />}>Send Communication</Button>
                <Button variant="outline" size="sm" icon={<FileText className="h-3.5 w-3.5" />}>Create Case</Button>
                <Button variant="primary" size="sm">Edit Profile</Button>
              </div>
            </div>

            {/* Quick info row */}
            <div className="mt-3 flex items-center gap-5 flex-wrap text-sm text-gray-600">
              <span className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-gray-400" />{member.phone}</span>
              {member.email && <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-gray-400" />{member.email}</span>}
              <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-gray-400" />{member.city}, {member.state} {member.zip}</span>
            </div>
          </div>

          {/* Risk score */}
          <div className="shrink-0 text-center">
            <div className={`flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold ring-4 ${
              member.riskScore >= 75 ? 'bg-red-50 text-red-600 ring-red-100' :
              member.riskScore >= 50 ? 'bg-amber-50 text-amber-600 ring-amber-100' :
              'bg-emerald-50 text-emerald-600 ring-emerald-100'
            }`}>
              {member.riskScore}
            </div>
            <p className="text-xs text-gray-400 mt-1">Risk Score</p>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs tabs={tabsWithCounts} active={tab} onChange={setTab} />

      <div className="mt-5">
        {tab === 'overview' && <OverviewTab member={member} openCases={openCases} comms={comms} />}
        {tab === 'timeline' && <TimelineTab member={member} comms={comms} cases={cases} />}
        {tab === 'communications' && <CommunicationsTab comms={comms} />}
        {tab === 'cases' && <CasesTab cases={cases} />}
        {tab === 'consents' && <ConsentsTab member={member} />}
      </div>
    </div>
  )
}

function OverviewTab({ member, openCases, comms }: { member: ReturnType<typeof getMemberById>; openCases: ReturnType<typeof getCasesByMemberId>; comms: ReturnType<typeof getCommunicationsByMemberId> }) {
  if (!member) return null
  return (
    <div className="grid grid-cols-3 gap-5">
      {/* Plan Info */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <Shield className="h-4 w-4 text-blue-600" />
          <p className="text-sm font-semibold text-gray-700">Plan Details</p>
        </div>
        <dl className="space-y-2.5">
          {[
            ['Plan Name', member.planName],
            ['Plan Type', member.planType],
            ['Plan ID', member.planId],
            ['Effective Date', member.effectiveDate],
            ['Status', member.membershipStatus],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between text-sm">
              <dt className="text-gray-500">{label}</dt>
              <dd className="font-medium text-gray-900 text-right">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      {/* Employer */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <Building2 className="h-4 w-4 text-blue-600" />
          <p className="text-sm font-semibold text-gray-700">Employer & Provider</p>
        </div>
        <dl className="space-y-2.5">
          {[
            ['Employer Group', member.employerGroup],
            ['Group ID', member.groupId],
            ['PCP', member.primaryCareProvider],
            ['Provider NPI', member.providerId],
            ['Network', member.networkStatus],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between text-sm">
              <dt className="text-gray-500">{label}</dt>
              <dd className="font-medium text-gray-900 text-right max-w-40 truncate" title={value}>{value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      {/* Demographics */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <UserCheck className="h-4 w-4 text-blue-600" />
          <p className="text-sm font-semibold text-gray-700">Demographics</p>
        </div>
        <dl className="space-y-2.5">
          {[
            ['Date of Birth', member.dob],
            ['Gender', member.gender],
            ['Language', member.language],
            ['Preferred Channel', member.preferredChannel],
            ['Address', `${member.address}, ${member.city}, ${member.state}`],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between text-sm gap-2">
              <dt className="text-gray-500 shrink-0">{label}</dt>
              <dd className="font-medium text-gray-900 text-right">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      {/* Relationship Graph */}
      <Card className="col-span-2">
        <p className="text-sm font-semibold text-gray-700 mb-3">Relationship Map</p>
        <div className="flex items-center justify-center gap-4 py-4">
          {[
            { label: 'Member', value: `${member.firstName} ${member.lastName}`, sub: member.memberId, color: 'bg-blue-700 text-white' },
            { label: null, value: '↔', color: 'bg-transparent text-gray-400 text-xl' },
            { label: 'Plan', value: member.planName, sub: member.planId, color: 'bg-blue-50 text-blue-700 border border-blue-200' },
            { label: null, value: '↔', color: 'bg-transparent text-gray-400 text-xl' },
            { label: 'Employer', value: member.employerGroup, sub: member.groupId, color: 'bg-gray-50 text-gray-700 border border-gray-200' },
            { label: null, value: '↔', color: 'bg-transparent text-gray-400 text-xl' },
            { label: 'PCP', value: member.primaryCareProvider, sub: 'Primary Care', color: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
          ].map((node, i) =>
            node.label === null ? (
              <span key={i} className="text-gray-300 text-lg">→</span>
            ) : (
              <div key={i} className={`flex flex-col items-center justify-center rounded-xl px-3 py-2.5 text-center ${node.color}`} style={{ minWidth: 110 }}>
                <p className="text-[10px] font-semibold uppercase tracking-wide opacity-70">{node.label}</p>
                <p className="text-xs font-semibold mt-0.5 leading-tight">{node.value}</p>
                {node.sub && <p className="text-[10px] opacity-60 mt-0.5">{node.sub}</p>}
              </div>
            )
          )}
        </div>
      </Card>

      {/* Activity */}
      <Card>
        <p className="text-sm font-semibold text-gray-700 mb-3">Activity Summary</p>
        <div className="space-y-3">
          {[
            { label: 'Communications', value: comms.length, color: 'text-blue-600' },
            { label: 'Open Cases', value: openCases.length, color: openCases.length > 0 ? 'text-amber-600' : 'text-emerald-600' },
            { label: 'Risk Score', value: member.riskScore, color: member.riskScore >= 75 ? 'text-red-600' : member.riskScore >= 50 ? 'text-amber-600' : 'text-emerald-600' },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between text-sm">
              <span className="text-gray-500">{item.label}</span>
              <span className={`font-semibold text-lg ${item.color}`}>{item.value}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function TimelineTab({ comms, cases }: { member: ReturnType<typeof getMemberById>; comms: ReturnType<typeof getCommunicationsByMemberId>; cases: ReturnType<typeof getCasesByMemberId> }) {
  const events = [
    ...comms.map((c) => ({ date: c.sentDate, type: 'comm', icon: <Mail className="h-3.5 w-3.5" />, color: 'blue', title: c.subject, sub: `${c.type} · ${c.channel} · ${c.status}`, id: c.id })),
    ...cases.map((c) => ({ date: c.openedDate, type: 'case', icon: <FileText className="h-3.5 w-3.5" />, color: c.status === 'Escalated' ? 'red' : c.status === 'Closed' ? 'grey' : 'amber', title: c.subject, sub: `Case ${c.caseNumber} · ${c.status}`, id: c.id })),
  ].sort((a, b) => b.date.localeCompare(a.date))

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-100 text-blue-600',
    amber: 'bg-amber-100 text-amber-600',
    red: 'bg-red-100 text-red-600',
    grey: 'bg-gray-100 text-gray-500',
    green: 'bg-emerald-100 text-emerald-600',
  }

  return (
    <Card>
      <p className="text-sm font-semibold text-gray-700 mb-4">Interaction Timeline</p>
      <div className="space-y-0">
        {events.map((event, i) => (
          <div key={event.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${colorMap[event.color]}`}>
                {event.icon}
              </div>
              {i < events.length - 1 && <div className="w-px flex-1 bg-gray-100 my-1" />}
            </div>
            <div className="pb-5 min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <p className="text-sm font-medium text-gray-900 leading-tight">{event.title}</p>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{event.sub}</p>
              <p className="text-xs text-gray-400 mt-0.5">{event.date}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function CommunicationsTab({ comms }: { comms: ReturnType<typeof getCommunicationsByMemberId> }) {
  const [expanded, setExpanded] = useState<string | null>(null)

  const channelIcon: Record<string, string> = { Mail: '✉', Email: '📧', SMS: '💬', Portal: '🌐', Print: '🖨' }

  return (
    <Card padding={false}>
      <div className="divide-y divide-gray-100">
        {comms.length === 0 && <p className="p-5 text-sm text-gray-500">No communications found.</p>}
        {comms.map((c) => (
          <div key={c.id}>
            <button
              onClick={() => setExpanded(expanded === c.id ? null : c.id)}
              className="w-full flex items-start gap-4 px-5 py-4 hover:bg-gray-50 text-left transition-colors"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-sm">
                {channelIcon[c.channel] || '📄'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{c.subject}</p>
                <p className="text-xs text-gray-500 mt-0.5">{c.type} · {c.channel} · {c.sentDate}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Badge variant={statusBadge(c.status)} dot>{c.status}</Badge>
                <span className="text-xs text-gray-400 font-mono">{c.contentVersion}</span>
                <ChevronRight className={`h-4 w-4 text-gray-400 transition-transform ${expanded === c.id ? 'rotate-90' : ''}`} />
              </div>
            </button>
            {expanded === c.id && (
              <div className="px-5 pb-5 bg-blue-50 border-t border-blue-100">
                <div className="mt-4 rounded-xl border border-blue-200 bg-white p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{c.type} Preview</p>
                      <p className="text-sm font-medium text-gray-900 mt-0.5">{c.subject}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" icon={<RefreshCw className="h-3 w-3" />}>Resend</Button>
                      <Button variant="outline" size="sm" icon={<FileText className="h-3 w-3" />}>Reproduce</Button>
                    </div>
                  </div>
                  <div className="rounded-lg bg-gray-50 border border-gray-200 p-4">
                    <p className="text-sm text-gray-700 leading-relaxed">{c.previewText}</p>
                    {c.claimRef && <p className="mt-2 text-xs text-gray-400 font-mono">Claim Ref: {c.claimRef}</p>}
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-3">
                    {Object.entries(c.dataSnapshot).map(([k, v]) => (
                      <div key={k} className="rounded-lg bg-gray-50 px-3 py-2">
                        <p className="text-xs text-gray-400 capitalize">{k.replace(/([A-Z])/g, ' $1').trim()}</p>
                        <p className="text-sm font-semibold text-gray-900 mt-0.5">{v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-xs text-gray-400">
                    <span>Template: {c.templateId}</span>
                    <span>·</span>
                    <span>Approved by: {c.approvedBy}</span>
                    <span>·</span>
                    <span>Delivered via: {c.deliveryMethod}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}

function CasesTab({ cases }: { cases: ReturnType<typeof getCasesByMemberId> }) {
  return (
    <Card padding={false}>
      <div className="divide-y divide-gray-100">
        {cases.length === 0 && <p className="p-5 text-sm text-gray-500">No cases found.</p>}
        {cases.map((c) => (
          <div key={c.id} className="px-5 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-medium text-gray-900">{c.subject}</p>
                  <Badge variant={statusBadge(c.status)}>{c.status}</Badge>
                  <Badge variant={c.priority === 'High' ? 'red' : c.priority === 'Medium' ? 'amber' : 'grey'}>{c.priority}</Badge>
                </div>
                <p className="text-xs text-gray-500 mt-1 font-mono">{c.caseNumber}</p>
                <p className="text-xs text-gray-600 mt-1.5 line-clamp-2">{c.description}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Opened {c.openedDate}</span>
                  <span>· Assigned to {c.assignedAgent}</span>
                  <span>· Queue: {c.queue}</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <Badge variant={statusBadge(c.slaStatus)}>{c.slaStatus}</Badge>
                <p className="text-xs text-gray-400 mt-1">SLA: {c.slaDeadline}</p>
              </div>
            </div>
            {c.notes.length > 0 && (
              <div className="mt-3 pl-3 border-l-2 border-gray-200">
                <p className="text-xs text-gray-400 mb-1">Latest note</p>
                <p className="text-xs text-gray-600">{c.notes[c.notes.length - 1]}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}

function ConsentsTab({ member }: { member: ReturnType<typeof getMemberById> }) {
  if (!member) return null
  const consents = [
    { type: 'HIPAA Authorization', status: 'Active', date: member.effectiveDate, channel: 'All', version: 'HIPAA-2023-v2' },
    { type: 'Electronic Communications (TCPA)', status: member.preferredChannel === 'SMS' ? 'Active' : 'Not Obtained', date: member.effectiveDate, channel: 'SMS', version: 'TCPA-2022-v1' },
    { type: 'Marketing Communications', status: 'Active', date: member.effectiveDate, channel: 'Email', version: 'MKTG-2024-v1' },
    { type: 'Member Portal Terms', status: 'Active', date: member.effectiveDate, channel: 'Portal', version: 'PORTAL-2024-v3' },
  ]
  const prefs = [
    { label: 'Preferred Channel', value: member.preferredChannel },
    { label: 'Preferred Language', value: member.language },
    { label: 'Email', value: member.email || 'Not on file' },
    { label: 'Phone', value: member.phone },
  ]

  return (
    <div className="grid grid-cols-2 gap-5">
      <Card>
        <p className="text-sm font-semibold text-gray-700 mb-4">Consent Records</p>
        <div className="space-y-3">
          {consents.map((c) => (
            <div key={c.type} className="flex items-start justify-between gap-3 py-2 border-b border-gray-100 last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-900">{c.type}</p>
                <p className="text-xs text-gray-400 mt-0.5">Version: {c.version} · Channel: {c.channel}</p>
                <p className="text-xs text-gray-400">Captured: {c.date}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {c.status === 'Active' ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <AlertTriangle className="h-4 w-4 text-amber-500" />}
                <Badge variant={c.status === 'Active' ? 'green' : 'amber'}>{c.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <p className="text-sm font-semibold text-gray-700 mb-4">Communication Preferences</p>
        <dl className="space-y-3">
          {prefs.map((p) => (
            <div key={p.label} className="flex justify-between text-sm py-2 border-b border-gray-100 last:border-0">
              <dt className="text-gray-500">{p.label}</dt>
              <dd className="font-medium text-gray-900">{p.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4">
          <Button variant="outline" size="sm" className="w-full">Update Preferences</Button>
        </div>
      </Card>
    </div>
  )
}
