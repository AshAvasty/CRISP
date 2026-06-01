export type CaseStatus = 'Open' | 'In Progress' | 'Pending Member' | 'Escalated' | 'Closed'
export type CasePriority = 'High' | 'Medium' | 'Low'
export type CaseType =
  | 'Appeal'
  | 'Grievance'
  | 'Billing Dispute'
  | 'Prior Auth'
  | 'Provider Change'
  | 'Enrollment Issue'
  | 'Claim Inquiry'
  | 'Coverage Question'

export interface Case {
  id: string
  caseNumber: string
  memberId: string
  type: CaseType
  status: CaseStatus
  priority: CasePriority
  subject: string
  description: string
  openedDate: string
  lastUpdated: string
  closedDate: string | null
  assignedAgent: string
  queue: string
  slaDeadline: string
  slaStatus: 'On Track' | 'At Risk' | 'Breached'
  relatedCommId?: string
  notes: string[]
}

export const cases: Case[] = [
  {
    id: 'cs001',
    caseNumber: 'CASE-2025-014421',
    memberId: 'm001',
    type: 'Appeal',
    status: 'In Progress',
    priority: 'High',
    subject: 'Appeal — Denied Physical Therapy Claim',
    description: 'Member appeals denial for physical therapy services on 04/15/2025. Claims PCP referral was obtained verbally. Requesting retrospective authorization review.',
    openedDate: '2025-04-22',
    lastUpdated: '2025-05-28',
    closedDate: null,
    assignedAgent: 'Jordan Mills',
    queue: 'Clinical Appeals',
    slaDeadline: '2025-06-21',
    slaStatus: 'On Track',
    relatedCommId: 'c002',
    notes: [
      'Member submitted written appeal with PCP letter on 04/28.',
      'Clinical reviewer requested additional documentation from Dr. Whitfield on 05/10.',
      'Documentation received 05/20. Under review.',
    ],
  },
  {
    id: 'cs002',
    caseNumber: 'CASE-2025-009881',
    memberId: 'm001',
    type: 'Billing Dispute',
    status: 'Closed',
    priority: 'Medium',
    subject: 'Billing Dispute — Duplicate Charge on EOB',
    description: 'Member reported duplicate line item on EOB dated 03/15/2025. Claim shows two specialist copays for single visit.',
    openedDate: '2025-03-18',
    lastUpdated: '2025-04-02',
    closedDate: '2025-04-02',
    assignedAgent: 'Rachel Odom',
    queue: 'Billing Resolution',
    slaDeadline: '2025-04-17',
    slaStatus: 'On Track',
    notes: [
      'Verified duplicate charge with claims team.',
      'Corrected EOB issued 04/02. Member notified by mail.',
      'Case closed — resolved in member\'s favor.',
    ],
  },
  {
    id: 'cs003',
    caseNumber: 'CASE-2025-018002',
    memberId: 'm002',
    type: 'Prior Auth',
    status: 'Open',
    priority: 'High',
    subject: 'Post-Op Prior Auth Extension — Physical Therapy',
    description: 'Member had knee surgery approved under PA-2025-007741. Requesting 12-session PT extension for post-operative recovery.',
    openedDate: '2025-05-21',
    lastUpdated: '2025-05-29',
    closedDate: null,
    assignedAgent: 'Marcus Webb',
    queue: 'Medical Management',
    slaDeadline: '2025-06-05',
    slaStatus: 'At Risk',
    notes: [
      'Surgeon submitted PT extension request 05/21.',
      'Clinical reviewer assigned 05/22. Awaiting determination.',
    ],
  },
  {
    id: 'cs004',
    caseNumber: 'CASE-2025-011740',
    memberId: 'm003',
    type: 'Coverage Question',
    status: 'Closed',
    priority: 'Low',
    subject: 'Coverage Question — Part D Formulary Change',
    description: 'Member called to inquire about metformin being moved to a different formulary tier per ANOC. Requested exception process information.',
    openedDate: '2025-01-08',
    lastUpdated: '2025-01-09',
    closedDate: '2025-01-09',
    assignedAgent: 'Sandra Kim',
    queue: 'Member Services',
    slaDeadline: '2025-01-12',
    slaStatus: 'On Track',
    notes: [
      'Explained formulary exception process to member.',
      'Member opted to request exception — form mailed same day.',
      'Case closed.',
    ],
  },
  {
    id: 'cs005',
    caseNumber: 'CASE-2025-019311',
    memberId: 'm007',
    type: 'Enrollment Issue',
    status: 'Escalated',
    priority: 'High',
    subject: 'Missing Email — Cannot Access Portal',
    description: 'Member cannot access member portal. No email on file. Caregiver (daughter) requesting portal access on behalf of member.',
    openedDate: '2025-05-27',
    lastUpdated: '2025-05-30',
    closedDate: null,
    assignedAgent: 'Marcus Webb',
    queue: 'Escalations',
    slaDeadline: '2025-06-03',
    slaStatus: 'At Risk',
    notes: [
      'Member does not have email address.',
      'Caregiver submitted authorized representative form.',
      'Escalated to IT — need proxy access solution.',
    ],
  },
  {
    id: 'cs006',
    caseNumber: 'CASE-2025-016654',
    memberId: 'm010',
    type: 'Provider Change',
    status: 'In Progress',
    priority: 'Medium',
    subject: 'PCP Change Request — Out-of-Network Alert',
    description: 'Member\'s current PCP (Dr. Vasquez) moved out of network effective May 1. Member requests assignment to in-network provider.',
    openedDate: '2025-05-05',
    lastUpdated: '2025-05-28',
    closedDate: null,
    assignedAgent: 'Jordan Mills',
    queue: 'Member Services',
    slaDeadline: '2025-06-05',
    slaStatus: 'On Track',
    notes: [
      'Sent in-network provider directory for Albuquerque area 05/06.',
      'Member selected Dr. Antonio Reyes — update pending confirmation.',
    ],
  },
]

export function getCasesByMemberId(memberId: string): Case[] {
  return cases.filter((c) => c.memberId === memberId)
}
