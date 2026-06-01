import { type ReactNode } from 'react'

type BadgeVariant = 'green' | 'amber' | 'red' | 'blue' | 'grey' | 'purple' | 'orange'

const variantClasses: Record<BadgeVariant, string> = {
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  amber: 'bg-amber-50 text-amber-700 ring-amber-200',
  red: 'bg-red-50 text-red-700 ring-red-200',
  blue: 'bg-blue-50 text-blue-700 ring-blue-200',
  grey: 'bg-gray-100 text-gray-600 ring-gray-200',
  purple: 'bg-purple-50 text-purple-700 ring-purple-200',
  orange: 'bg-orange-50 text-orange-700 ring-orange-200',
}

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
  size?: 'sm' | 'md'
  dot?: boolean
}

export function Badge({ variant = 'grey', children, size = 'sm', dot }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ring-1 ring-inset ${variantClasses[variant]} ${
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm'
      }`}
    >
      {dot && (
        <span className={`h-1.5 w-1.5 rounded-full ${
          variant === 'green' ? 'bg-emerald-500' :
          variant === 'amber' ? 'bg-amber-500' :
          variant === 'red' ? 'bg-red-500' :
          variant === 'blue' ? 'bg-blue-500' :
          variant === 'purple' ? 'bg-purple-500' :
          variant === 'orange' ? 'bg-orange-500' :
          'bg-gray-400'
        }`} />
      )}
      {children}
    </span>
  )
}

export function statusBadge(status: string) {
  const map: Record<string, BadgeVariant> = {
    active: 'green',
    Active: 'green',
    Open: 'blue',
    'In Progress': 'amber',
    'Pending Member': 'orange',
    Escalated: 'red',
    Closed: 'grey',
    Delivered: 'green',
    Opened: 'blue',
    Bounced: 'red',
    Pending: 'amber',
    Failed: 'red',
    Printed: 'grey',
    'On Track': 'green',
    'At Risk': 'amber',
    Breached: 'red',
    Completed: 'grey',
    Draft: 'grey',
    Scheduled: 'blue',
    Paused: 'orange',
    Critical: 'red',
    Warning: 'amber',
    Info: 'blue',
    Block: 'red',
    Quarantine: 'orange',
    Warn: 'amber',
    Corrected: 'green',
    Rejected: 'red',
    Investigating: 'amber',
    Resolved: 'green',
    inactive: 'grey',
    pending: 'amber',
  }
  return map[status] ?? 'grey'
}
