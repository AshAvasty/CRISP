import { useState } from 'react'
import { Search, Bell, HelpCircle, X } from 'lucide-react'
import { RoleSwitcher } from './RoleSwitcher'
import { searchMembers } from '../../data/members'
import { useNavigate } from 'react-router-dom'

export function TopBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<ReturnType<typeof searchMembers>>([])
  const [focused, setFocused] = useState(false)
  const navigate = useNavigate()

  function handleSearch(q: string) {
    setQuery(q)
    setResults(q.length >= 2 ? searchMembers(q).slice(0, 5) : [])
  }

  function selectMember(id: string) {
    navigate(`/customers/${id}`)
    setQuery('')
    setResults([])
  }

  return (
    <header className="fixed top-0 left-60 right-0 z-30 flex h-14 items-center border-b border-gray-200 bg-white px-5 gap-4">
      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Search members, cases, communications…"
          className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-9 text-sm placeholder:text-gray-400 focus:bg-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
        />
        {query && (
          <button onClick={() => handleSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <X className="h-3.5 w-3.5" />
          </button>
        )}
        {focused && results.length > 0 && (
          <div className="absolute top-full mt-1.5 w-full rounded-xl border border-gray-200 bg-white shadow-card-md z-50 overflow-hidden">
            <div className="px-3 pt-2.5 pb-1">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Members</p>
            </div>
            {results.map((m) => (
              <button
                key={m.id}
                onMouseDown={() => selectMember(m.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 text-left"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                  {m.firstName[0]}{m.lastName[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900">{m.firstName} {m.lastName}</p>
                  <p className="text-xs text-gray-500">{m.memberId} · {m.planName}</p>
                </div>
                <div className={`ml-auto text-xs px-1.5 py-0.5 rounded-full font-medium ${
                  m.membershipStatus === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  {m.membershipStatus}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1 ml-auto">
        <button className="relative flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
          <HelpCircle className="h-4 w-4" />
        </button>
        <div className="ml-1 h-6 w-px bg-gray-200" />
        <RoleSwitcher />
      </div>
    </header>
  )
}
