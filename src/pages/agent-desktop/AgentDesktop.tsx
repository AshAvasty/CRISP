import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  MessageSquare, Phone, Mail, Search, Sparkles, ChevronRight,
  Send, Clock, AlertTriangle, CheckCircle2, Users, FileText, Zap
} from 'lucide-react'
import { members } from '../../data/members'
import { getCommunicationsByMemberId } from '../../data/communications'
import { getCasesByMemberId } from '../../data/cases'
import { Card } from '../../components/ui/Card'
import { Badge, statusBadge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'

const INBOX = [
  { id: 'i1', channel: 'phone', name: 'Margaret Thornton', memberId: 'm001', topic: 'Physical therapy appeal — waiting on status', time: '2m ago', priority: 'high', status: 'Active' },
  { id: 'i2', channel: 'chat', name: 'Carlos Reyes', memberId: 'm002', topic: 'Post-surgical PT authorization extension', time: '18m ago', priority: 'high', status: 'Waiting' },
  { id: 'i3', channel: 'email', name: 'Dorothy Chambers', memberId: 'm007', topic: 'Portal access issue — caregiver proxy request', time: '1h ago', priority: 'medium', status: 'Pending' },
  { id: 'i4', channel: 'email', name: 'Yolanda Morales', memberId: 'm010', topic: 'PCP change — provider network question', time: '2h ago', priority: 'low', status: 'Pending' },
]

const AI_SUGGESTIONS = [
  'Member has an open appeal for claim CLM-2025-041109. Resolution deadline: June 21, 2025.',
  'Last communication: Denial Letter sent 04/20/2025 — physical therapy authorization required.',
  'Risk score: 72 (High Utilizer). Chronic condition flags active.',
]

const NEXT_BEST_ACTIONS = [
  { label: 'Send Appeal Status Update', icon: <Send className="h-3.5 w-3.5" />, variant: 'primary' as const },
  { label: 'Escalate to Clinical Review', icon: <AlertTriangle className="h-3.5 w-3.5" />, variant: 'outline' as const },
  { label: 'Schedule Callback', icon: <Phone className="h-3.5 w-3.5" />, variant: 'outline' as const },
]

export function AgentDesktop() {
  const navigate = useNavigate()
  const [activeInteraction, setActiveInteraction] = useState(INBOX[0])
  const member = members.find((m) => m.id === activeInteraction.memberId)
  const comms = member ? getCommunicationsByMemberId(member.id) : []
  const cases = member ? getCasesByMemberId(member.id) : []
  const openCases = cases.filter((c) => c.status !== 'Closed')

  const channelIcon: Record<string, React.ReactNode> = {
    phone: <Phone className="h-3.5 w-3.5" />,
    chat: <MessageSquare className="h-3.5 w-3.5" />,
    email: <Mail className="h-3.5 w-3.5" />,
  }

  return (
    <div className="flex h-[calc(100vh-56px)] overflow-hidden">
      {/* Inbox Panel */}
      <div className="w-72 shrink-0 border-r border-gray-200 bg-white flex flex-col">
        <div className="px-4 py-3 border-b border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold text-gray-900">Unified Inbox</p>
            <Badge variant="red" size="sm">{INBOX.length} active</Badge>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
            <input placeholder="Search interactions…" className="w-full rounded-lg border border-gray-200 bg-gray-50 py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:border-blue-400 focus:bg-white transition-all" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
          {INBOX.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveInteraction(item)}
              className={`w-full flex items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-gray-50 ${activeInteraction.id === item.id ? 'bg-blue-50 border-r-2 border-blue-700' : ''}`}
            >
              <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold mt-0.5 ${
                item.channel === 'phone' ? 'bg-emerald-100 text-emerald-700' :
                item.channel === 'chat' ? 'bg-blue-100 text-blue-700' :
                'bg-gray-100 text-gray-600'
              }`}>
                {channelIcon[item.channel]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <p className="text-xs font-semibold text-gray-900 truncate">{item.name}</p>
                  <span className="text-[10px] text-gray-400 shrink-0">{item.time}</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{item.topic}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <Badge variant={item.status === 'Active' ? 'green' : item.status === 'Waiting' ? 'amber' : 'grey'} size="sm">{item.status}</Badge>
                  <Badge variant={item.priority === 'high' ? 'red' : item.priority === 'medium' ? 'amber' : 'grey'} size="sm">{item.priority}</Badge>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Customer context panel */}
        <div className="w-80 shrink-0 border-r border-gray-200 bg-white overflow-y-auto">
          {member && (
            <div className="p-4">
              {/* Mini profile */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-sm font-bold text-white">
                  {member.firstName[0]}{member.lastName[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900">{member.firstName} {member.lastName}</p>
                  <p className="text-xs text-gray-500 font-mono">{member.memberId}</p>
                  <Badge variant={statusBadge(member.membershipStatus)} size="sm" dot>{member.membershipStatus}</Badge>
                </div>
              </div>

              <button onClick={() => navigate(`/customers/${member.id}`)} className="w-full text-xs text-blue-600 hover:text-blue-800 flex items-center justify-center gap-1 py-1.5 rounded-lg border border-blue-200 bg-blue-50 mb-4 font-medium">
                View Full Profile <ChevronRight className="h-3 w-3" />
              </button>

              {/* Quick facts */}
              <div className="space-y-2 mb-4">
                {[
                  [<Shield className="h-3 w-3" key="s" />, member.planName],
                  [<Phone className="h-3 w-3" key="p" />, member.phone],
                  [<Mail className="h-3 w-3" key="m" />, member.email || 'No email on file'],
                ].map(([icon, val], i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                    <span className="text-gray-400">{icon}</span> {val as string}
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { label: 'Risk', value: member.riskScore, color: member.riskScore >= 75 ? 'text-red-600' : member.riskScore >= 50 ? 'text-amber-600' : 'text-emerald-600' },
                  { label: 'Open Cases', value: openCases.length, color: openCases.length > 0 ? 'text-amber-600' : 'text-emerald-600' },
                  { label: 'Comms', value: comms.length, color: 'text-blue-600' },
                ].map((s) => (
                  <div key={s.label} className="rounded-lg bg-gray-50 p-2 text-center">
                    <p className={`text-lg font-bold ${s.color}`}>{s.value}</p>
                    <p className="text-[10px] text-gray-500">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Recent comms */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Recent Communications</p>
                <div className="space-y-1.5">
                  {comms.slice(0, 3).map((c) => (
                    <div key={c.id} className="flex items-center gap-2 rounded-lg bg-gray-50 px-2.5 py-2">
                      <div className={`h-1.5 w-1.5 rounded-full ${c.status === 'Delivered' ? 'bg-emerald-400' : c.status === 'Opened' ? 'bg-blue-400' : 'bg-amber-400'}`} />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-gray-700 truncate">{c.type}</p>
                        <p className="text-[10px] text-gray-400">{c.sentDate} · {c.channel}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Interaction + AI panel */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Active interaction header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-gray-900">{activeInteraction.topic}</h2>
              <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                <span className="capitalize">{activeInteraction.channel}</span>
                <span>·</span>
                <span>{activeInteraction.name}</span>
                <span>·</span>
                <Clock className="h-3 w-3" />
                <span>{activeInteraction.time}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">Log Disposition</Button>
              <Button variant="outline" size="sm" icon={<FileText className="h-3.5 w-3.5" />}>Create Case</Button>
              <Button variant="primary" size="sm" icon={<Send className="h-3.5 w-3.5" />}>Send Communication</Button>
            </div>
          </div>

          {/* AI Assist */}
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-700">
                <Sparkles className="h-3.5 w-3.5 text-white" />
              </div>
              <p className="text-sm font-semibold text-blue-900">AI Assist</p>
              <Badge variant="blue" size="sm">Live context</Badge>
            </div>

            <div className="space-y-2 mb-4">
              {AI_SUGGESTIONS.map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-blue-800">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-500 mt-0.5" />
                  <span>{s}</span>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-blue-200 bg-white p-3 mb-3">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Suggested Response</p>
              <p className="text-sm text-gray-700">
                "Hello Ms. Thornton, I can see your appeal for the physical therapy claim is currently in review. Our clinical team received Dr. Whitfield's documentation on May 20th and is actively evaluating. You should receive a determination by June 21st. Would you like me to send you a written status update?"
              </p>
            </div>

            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Next Best Actions</p>
            <div className="flex gap-2 flex-wrap">
              {NEXT_BEST_ACTIONS.map((a) => (
                <Button key={a.label} variant={a.variant} size="sm" icon={a.icon}>{a.label}</Button>
              ))}
            </div>
          </Card>

          {/* Open Cases */}
          {openCases.length > 0 && (
            <Card>
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <p className="text-sm font-semibold text-gray-700">Open Cases</p>
                <Badge variant="amber" size="sm">{openCases.length}</Badge>
              </div>
              <div className="space-y-2">
                {openCases.map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2.5">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{c.subject}</p>
                      <p className="text-xs text-gray-500">{c.caseNumber} · SLA: {c.slaDeadline}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={statusBadge(c.slaStatus)}>{c.slaStatus}</Badge>
                      <Badge variant={statusBadge(c.status)}>{c.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Knowledge Articles */}
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Zap className="h-4 w-4 text-blue-600" />
              <p className="text-sm font-semibold text-gray-700">Suggested Knowledge Articles</p>
            </div>
            <div className="space-y-2">
              {[
                { title: 'Appeal Process — Clinical Decisions', views: '1.2k', relevance: 98 },
                { title: 'Retrospective Authorization Policy', views: '847', relevance: 91 },
                { title: 'Physical Therapy Coverage Guidelines (PPO)', views: '534', relevance: 84 },
              ].map((a) => (
                <button key={a.title} className="w-full flex items-center justify-between rounded-lg hover:bg-gray-50 px-3 py-2.5 text-left transition-colors">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 text-xs font-bold">
                      {a.relevance}%
                    </div>
                    <p className="text-sm text-gray-700 font-medium">{a.title}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Users className="h-3 w-3" />{a.views}
                    <ChevronRight className="h-3.5 w-3.5 text-gray-300" />
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function Shield({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  )
}
