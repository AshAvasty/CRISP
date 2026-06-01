import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Users, MessageSquare, FileText, BarChart3,
  Shield, Megaphone, ClipboardList, Database, BookOpen, Settings,
  Activity, Layers
} from 'lucide-react'
import { useRoleStore } from '../../store/roleStore'

interface NavItem {
  to: string
  icon: React.ReactNode
  label: string
  roles: string[]
  badge?: string
}

const navItems: NavItem[] = [
  { to: '/agent-desktop', icon: <LayoutDashboard className="h-4 w-4" />, label: 'Agent Desktop', roles: ['agent'] },
  { to: '/customers', icon: <Users className="h-4 w-4" />, label: 'Members', roles: ['agent', 'compliance'] },
  { to: '/cases', icon: <ClipboardList className="h-4 w-4" />, label: 'Cases', roles: ['agent'], badge: '3' },
  { to: '/communications', icon: <MessageSquare className="h-4 w-4" />, label: 'Communications', roles: ['agent', 'compliance'] },
  { to: '/data-quality', icon: <Database className="h-4 w-4" />, label: 'Data Quality', roles: ['compliance'], badge: '4' },
  { to: '/audit', icon: <Shield className="h-4 w-4" />, label: 'Audit & Compliance', roles: ['compliance'] },
  { to: '/content', icon: <BookOpen className="h-4 w-4" />, label: 'Content Library', roles: ['compliance', 'campaign'] },
  { to: '/campaigns', icon: <Megaphone className="h-4 w-4" />, label: 'Campaigns', roles: ['campaign'] },
  { to: '/segments', icon: <Layers className="h-4 w-4" />, label: 'Audience Segments', roles: ['campaign'] },
  { to: '/analytics', icon: <BarChart3 className="h-4 w-4" />, label: 'Analytics', roles: ['agent', 'compliance', 'campaign'] },
  { to: '/reports', icon: <FileText className="h-4 w-4" />, label: 'Reports', roles: ['compliance', 'campaign'] },
]

const bottomItems: NavItem[] = [
  { to: '/settings', icon: <Settings className="h-4 w-4" />, label: 'Settings', roles: ['agent', 'compliance', 'campaign'] },
]

export function Sidebar() {
  const { role } = useRoleStore()
  const visible = navItems.filter((n) => n.roles.includes(role))

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex h-14 items-center border-b border-gray-200 px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-700">
            <Activity className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900 leading-none">CRISP</p>
            <p className="text-[10px] text-gray-400 leading-none mt-0.5">Unified Platform</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 scrollbar-thin">
        <ul className="space-y-0.5">
          {visible.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`
                }
              >
                {item.icon}
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-100 px-1.5 text-xs font-semibold text-blue-700">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom */}
      <div className="border-t border-gray-200 px-3 py-3">
        {bottomItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </div>
    </aside>
  )
}
