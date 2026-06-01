import { useState, useRef, useEffect } from 'react'
import { ChevronDown, UserCircle2 } from 'lucide-react'
import { useRoleStore, ROLES, type Role } from '../../store/roleStore'

export function RoleSwitcher() {
  const { role, setRole } = useRoleStore()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const current = ROLES[role]

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm hover:bg-gray-50 transition-colors shadow-sm"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-700 text-xs font-semibold text-white">
          {current.initials}
        </div>
        <div className="text-left hidden sm:block">
          <p className="font-medium text-gray-900 leading-tight">{current.label}</p>
          <p className="text-xs text-gray-500 leading-tight">{current.description}</p>
        </div>
        <ChevronDown className={`h-3.5 w-3.5 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-64 rounded-xl border border-gray-200 bg-white shadow-card-md z-50 overflow-hidden">
          <div className="px-3 pt-3 pb-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Switch Role</p>
          </div>
          {(Object.entries(ROLES) as [Role, typeof ROLES[Role]][]).map(([key, r]) => (
            <button
              key={key}
              onClick={() => { setRole(key); setOpen(false) }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-gray-50 ${
                role === key ? 'bg-blue-50' : ''
              }`}
            >
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                role === key ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                {r.initials}
              </div>
              <div className="min-w-0">
                <p className={`text-sm font-medium ${role === key ? 'text-blue-700' : 'text-gray-900'}`}>{r.label}</p>
                <p className="text-xs text-gray-500">{r.description}</p>
              </div>
              {role === key && (
                <div className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-700" />
              )}
            </button>
          ))}
          <div className="border-t border-gray-100 px-3 py-2.5">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <UserCircle2 className="h-3.5 w-3.5" />
              Demo mode — switching changes your view
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
