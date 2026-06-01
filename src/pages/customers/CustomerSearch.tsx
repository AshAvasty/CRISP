import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Users, ChevronRight, TrendingUp } from 'lucide-react'
import { members, searchMembers } from '../../data/members'
import { Badge, statusBadge } from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'

export function CustomerSearch() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const results = query.length >= 1 ? searchMembers(query) : members

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Members</h1>
        <p className="text-sm text-gray-500 mt-0.5">Search and manage member records across all plans and employer groups</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Members', value: '142,300', sub: 'Active enrollment', icon: <Users className="h-5 w-5" />, accent: 'blue' as const },
          { label: 'New This Month', value: '1,241', sub: '+4.2% vs prior month', icon: <TrendingUp className="h-5 w-5" />, accent: 'green' as const },
          { label: 'Open Cases', value: '3,814', sub: '12 escalated', icon: <TrendingUp className="h-5 w-5" />, accent: 'amber' as const },
          { label: 'Data Quality', value: '96.1%', sub: 'Completeness score', icon: <TrendingUp className="h-5 w-5" />, accent: 'blue' as const },
        ].map((s) => (
          <Card key={s.label}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{s.label}</p>
                <p className="mt-1 text-2xl font-semibold text-gray-900">{s.value}</p>
                <p className="mt-0.5 text-xs text-gray-500">{s.sub}</p>
              </div>
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                s.accent === 'blue' ? 'bg-blue-50 text-blue-600' :
                s.accent === 'green' ? 'bg-emerald-50 text-emerald-600' :
                'bg-amber-50 text-amber-600'
              }`}>
                {s.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Search */}
      <Card className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, Member ID, email, plan, or employer group…"
            className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-9 pr-4 text-sm placeholder:text-gray-400 focus:bg-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
          />
        </div>
      </Card>

      {/* Results */}
      <Card padding={false}>
        <div className="divide-y divide-gray-100">
          <div className="px-5 py-3 flex items-center justify-between">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              {results.length} member{results.length !== 1 ? 's' : ''} {query ? 'found' : 'shown'}
            </p>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span>Member ID</span>
              <span>Plan</span>
              <span>Status</span>
              <span>Risk</span>
            </div>
          </div>
          {results.map((m) => (
            <button
              key={m.id}
              onClick={() => navigate(`/customers/${m.id}`)}
              className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 transition-colors text-left group"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-blue-200 text-sm font-semibold text-blue-700">
                {m.firstName[0]}{m.lastName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-gray-900">{m.firstName} {m.lastName}</p>
                  {m.tags.slice(0, 2).map((t) => (
                    <Badge key={t} variant="grey" size="sm">{t}</Badge>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{m.memberId} · DOB {m.dob} · {m.city}, {m.state}</p>
              </div>
              <div className="hidden md:flex items-center gap-6 text-sm">
                <div className="text-right min-w-0">
                  <p className="text-xs font-medium text-gray-900 truncate max-w-40">{m.planName}</p>
                  <p className="text-xs text-gray-400">{m.planType}</p>
                </div>
                <Badge variant={statusBadge(m.membershipStatus)} dot>{m.membershipStatus}</Badge>
                <div className="text-right w-14">
                  <div className="flex items-center justify-end gap-1">
                    <div className={`h-1.5 rounded-full ${m.riskScore >= 75 ? 'bg-red-400' : m.riskScore >= 50 ? 'bg-amber-400' : 'bg-emerald-400'}`} style={{ width: `${m.riskScore * 0.4}px` }} />
                    <span className={`text-xs font-semibold ${m.riskScore >= 75 ? 'text-red-600' : m.riskScore >= 50 ? 'text-amber-600' : 'text-emerald-600'}`}>{m.riskScore}</span>
                  </div>
                  <p className="text-xs text-gray-400">risk</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-400 shrink-0 ml-2" />
            </button>
          ))}
        </div>
      </Card>
    </div>
  )
}
