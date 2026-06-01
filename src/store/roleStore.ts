import { create } from 'zustand'

export type Role = 'agent' | 'compliance' | 'campaign'

interface RoleStore {
  role: Role
  setRole: (role: Role) => void
}

export const useRoleStore = create<RoleStore>((set) => ({
  role: 'agent',
  setRole: (role) => set({ role }),
}))

export const ROLES: Record<Role, { label: string; description: string; avatar: string; initials: string }> = {
  agent: {
    label: 'Service Agent',
    description: 'Member Services',
    avatar: 'SA',
    initials: 'SA',
  },
  compliance: {
    label: 'Compliance Manager',
    description: 'Regulatory & Audit',
    avatar: 'CM',
    initials: 'CM',
  },
  campaign: {
    label: 'Campaign Manager',
    description: 'Marketing & Growth',
    avatar: 'MK',
    initials: 'MK',
  },
}
