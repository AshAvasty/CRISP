export type CampaignStatus = 'Active' | 'Draft' | 'Scheduled' | 'Completed' | 'Paused'
export type CampaignChannel = 'Email' | 'Mail' | 'SMS' | 'Portal' | 'Multi-Channel'

export interface Campaign {
  id: string
  name: string
  status: CampaignStatus
  channel: CampaignChannel
  type: string
  audience: string
  estimatedReach: number
  sent: number
  opened: number
  responded: number
  startDate: string
  endDate: string
  goal: string
  goalTarget: number
  goalCurrent: number
  owner: string
  tags: string[]
}

export const campaigns: Campaign[] = [
  {
    id: 'camp001',
    name: '2025 Annual Wellness Visit Drive — Medicare Advantage',
    status: 'Active',
    channel: 'Multi-Channel',
    type: 'Care Gap Closure',
    audience: 'MA members without AWV in 2025',
    estimatedReach: 14820,
    sent: 12400,
    opened: 7812,
    responded: 3241,
    startDate: '2025-04-01',
    endDate: '2025-06-30',
    goal: 'AWV Completions',
    goalTarget: 5000,
    goalCurrent: 3241,
    owner: 'Clinical Programs Team',
    tags: ['Medicare', 'HEDIS', 'Preventive Care'],
  },
  {
    id: 'camp002',
    name: 'Open Enrollment 2026 — Employer Group Renewal',
    status: 'Scheduled',
    channel: 'Multi-Channel',
    type: 'Enrollment',
    audience: 'All active employer group members',
    estimatedReach: 89000,
    sent: 0,
    opened: 0,
    responded: 0,
    startDate: '2025-10-01',
    endDate: '2025-11-15',
    goal: 'Renewals Completed',
    goalTarget: 75000,
    goalCurrent: 0,
    owner: 'Enrollment Operations',
    tags: ['Open Enrollment', 'Annual'],
  },
  {
    id: 'camp003',
    name: 'Diabetes Management Program — High-Risk Outreach',
    status: 'Active',
    channel: 'Mail',
    type: 'Disease Management',
    audience: 'Members with diabetes DX and HbA1c >8',
    estimatedReach: 3210,
    sent: 3210,
    opened: 0,
    responded: 892,
    startDate: '2025-03-15',
    endDate: '2025-09-30',
    goal: 'Program Enrollments',
    goalTarget: 1500,
    goalCurrent: 892,
    owner: 'Clinical Programs Team',
    tags: ['Disease Management', 'HEDIS', 'High-Risk'],
  },
  {
    id: 'camp004',
    name: 'Digital Engagement — Portal Activation Drive',
    status: 'Completed',
    channel: 'Email',
    type: 'Engagement',
    audience: 'Members without portal login in 90 days',
    estimatedReach: 22100,
    sent: 22100,
    opened: 11890,
    responded: 4782,
    startDate: '2025-01-15',
    endDate: '2025-03-31',
    goal: 'Portal Activations',
    goalTarget: 4000,
    goalCurrent: 4782,
    owner: 'Digital Experience Team',
    tags: ['Digital', 'Engagement'],
  },
]

export const audienceSegments = [
  { id: 's001', name: 'High-Risk Medicare Advantage', count: 8420, filters: ['Plan Type = Medicare Advantage', 'Risk Score > 75', 'Age > 65'] },
  { id: 's002', name: 'Preventive Care Gap — Diabetic', count: 3210, filters: ['Diagnosis = Diabetes (ICD E11)', 'Last HbA1c > 12 months ago'] },
  { id: 's003', name: 'New Members Q1 2025', count: 14330, filters: ['Effective Date >= 01/01/2025', 'Effective Date <= 03/31/2025'] },
  { id: 's004', name: 'Bilingual — Spanish Preferred', count: 11750, filters: ['Preferred Language = Spanish'] },
  { id: 's005', name: 'Portal Non-Users', count: 22100, filters: ['Last Portal Login > 90 days ago OR Portal Never Activated'] },
]
