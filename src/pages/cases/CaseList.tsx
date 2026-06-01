import { useNavigate } from 'react-router-dom'
import { ClipboardList, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { cases } from '../../data/cases'
import { members } from '../../data/members'
import { Card, StatCard } from '../../components/ui/Card'
import { Badge, statusBadge } from '../../components/ui/Badge'

export function CaseList() {
  const navigate = useNavigate()

  const open = cases.filter((c) => c.status !== 'Closed')
  const escalated = cases.filter((c) => c.status === 'Escalated')
  const atRisk = cases.filter((c) => c.slaStatus === 'At Risk' || c.slaStatus === 'Breached')

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Cases</h1>
        <p className="text-sm text-gray-500 mt-0.5">Active service cases, appeals, and member interactions</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Open Cases" value={open.length} sub="Across all queues" accent="blue" icon={<ClipboardList className="h-5 w-5" />} />
        <StatCard label="Escalated" value={escalated.length} sub="Needs immediate attention" accent="red" icon={<AlertTriangle className="h-5 w-5" />} />
        <StatCard label="SLA At Risk" value={atRisk.length} sub="Need action today" accent="amber" icon={<Clock className="h-5 w-5" />} />
        <StatCard label="Closed This Month" value={cases.filter(c => c.status === 'Closed').length} sub="Resolved" accent="green" icon={<CheckCircle2 className="h-5 w-5" />} />
      </div>

      <Card padding={false}>
        <div className="px-5 py-3 border-b border-gray-100">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{cases.length} cases</p>
        </div>
        <div className="divide-y divide-gray-100">
          {cases.map((c) => {
            const member = members.find((m) => m.id === c.memberId)
            return (
              <button
                key={c.id}
                onClick={() => navigate(`/customers/${c.memberId}`)}
                className="w-full flex items-start gap-4 px-5 py-4 hover:bg-gray-50 transition-colors text-left group"
              >
                <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${
                  c.status === 'Escalated' ? 'bg-red-500' :
                  c.status === 'In Progress' ? 'bg-amber-500' :
                  c.status === 'Open' ? 'bg-blue-500' :
                  c.status === 'Closed' ? 'bg-gray-300' : 'bg-gray-400'
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-gray-900">{c.subject}</p>
                    <Badge variant={statusBadge(c.status)}>{c.status}</Badge>
                    <Badge variant={c.priority === 'High' ? 'red' : c.priority === 'Medium' ? 'amber' : 'grey'}>{c.priority}</Badge>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 font-mono">{c.caseNumber}</p>
                  {member && <p className="text-xs text-gray-600 mt-0.5">{member.firstName} {member.lastName} · {member.memberId}</p>}
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                    <span>{c.type}</span>
                    <span>·</span>
                    <span>{c.queue}</span>
                    <span>·</span>
                    <span>{c.assignedAgent}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <Badge variant={statusBadge(c.slaStatus)}>{c.slaStatus}</Badge>
                  <p className="text-xs text-gray-400 mt-1">SLA: {c.slaDeadline}</p>
                </div>
              </button>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
