export interface QualityDimension {
  name: string
  score: number
  change: number
  threshold: number
}

export interface FeedAlert {
  id: string
  feed: string
  type: 'Volume Spike' | 'Field Drift' | 'Null Surge' | 'Format Error' | 'Schema Mismatch'
  severity: 'Critical' | 'Warning' | 'Info'
  recordsAffected: number
  detectedAt: string
  description: string
  status: 'Open' | 'Investigating' | 'Resolved'
}

export interface RemediationRecord {
  id: string
  feed: string
  memberId: string
  memberName: string
  field: string
  failureReason: string
  rawValue: string
  suggestedValue: string
  severity: 'Block' | 'Quarantine' | 'Warn'
  receivedAt: string
  status: 'Pending' | 'Corrected' | 'Rejected'
}

export interface DomainQuality {
  domain: string
  completeness: number
  validity: number
  consistency: number
  freshness: number
  uniqueness: number
  totalRecords: number
  failedRecords: number
}

export const qualityDimensions: QualityDimension[] = [
  { name: 'Completeness', score: 94.2, change: +0.8, threshold: 95 },
  { name: 'Validity', score: 98.1, change: +0.3, threshold: 97 },
  { name: 'Consistency', score: 91.7, change: -1.2, threshold: 93 },
  { name: 'Freshness', score: 96.5, change: +2.1, threshold: 95 },
  { name: 'Uniqueness', score: 99.3, change: 0, threshold: 99 },
]

export const feedAlerts: FeedAlert[] = [
  {
    id: 'a001',
    feed: 'Claims Feed — Anthem EDI 837',
    type: 'Volume Spike',
    severity: 'Critical',
    recordsAffected: 2340,
    detectedAt: '2025-05-31T08:14:00Z',
    description: 'Inbound claim volume 340% above 30-day baseline. Possible batch resend from payer. 2,340 records quarantined pending review.',
    status: 'Investigating',
  },
  {
    id: 'a002',
    feed: 'Membership Enrollment — Employer Groups',
    type: 'Field Drift',
    severity: 'Warning',
    recordsAffected: 187,
    detectedAt: '2025-05-30T22:45:00Z',
    description: 'ZIP code field showing non-standard 9-digit format without hyphen in 187 records from group GRP-MHS-7741.',
    status: 'Open',
  },
  {
    id: 'a003',
    feed: 'Provider Roster — NPI Registry Sync',
    type: 'Null Surge',
    severity: 'Warning',
    recordsAffected: 412,
    detectedAt: '2025-05-29T14:30:00Z',
    description: 'Specialty code field null in 412 provider records. Registry sync may have missed a required field mapping.',
    status: 'Open',
  },
  {
    id: 'a004',
    feed: 'Pharmacy Claims — Part D PDE',
    type: 'Format Error',
    severity: 'Info',
    recordsAffected: 23,
    detectedAt: '2025-05-28T09:00:00Z',
    description: 'NDC drug code format mismatch in 23 records. Expected 11-digit, received 10-digit (missing leading zero).',
    status: 'Resolved',
  },
]

export const remediationQueue: RemediationRecord[] = [
  {
    id: 'r001',
    feed: 'Membership Enrollment',
    memberId: 'm010',
    memberName: 'Yolanda Morales',
    field: 'zip_code',
    failureReason: 'Invalid ZIP format — expected 5 digits, received "871075"',
    rawValue: '871075',
    suggestedValue: '87107',
    severity: 'Warn',
    receivedAt: '2025-05-30T22:45:00Z',
    status: 'Pending',
  },
  {
    id: 'r002',
    feed: 'Claims Feed',
    memberId: 'm001',
    memberName: 'Margaret Thornton',
    field: 'service_date',
    failureReason: 'Date out of valid range — service date is after claim receipt date',
    rawValue: '2025-06-15',
    suggestedValue: '2025-05-15',
    severity: 'Block',
    receivedAt: '2025-05-31T08:14:00Z',
    status: 'Pending',
  },
  {
    id: 'r003',
    feed: 'Provider Roster',
    memberId: '',
    memberName: 'N/A',
    field: 'specialty_code',
    failureReason: 'Required field missing — specialty_code is null',
    rawValue: '',
    suggestedValue: '207Q00000X (Family Medicine)',
    severity: 'Quarantine',
    receivedAt: '2025-05-29T14:30:00Z',
    status: 'Pending',
  },
  {
    id: 'r004',
    feed: 'Claims Feed',
    memberId: 'm003',
    memberName: 'Patricia Nguyen',
    field: 'rendering_npi',
    failureReason: 'NPI failed Luhn check — invalid identifier',
    rawValue: '1234567891',
    suggestedValue: '1122334455',
    severity: 'Block',
    receivedAt: '2025-05-31T08:14:00Z',
    status: 'Pending',
  },
  {
    id: 'r005',
    feed: 'Membership Enrollment',
    memberId: 'm006',
    memberName: 'Amir Hassan',
    field: 'effective_date',
    failureReason: 'Effective date precedes open enrollment window',
    rawValue: '2024-06-01',
    suggestedValue: '2024-07-01',
    severity: 'Warn',
    receivedAt: '2025-05-30T22:45:00Z',
    status: 'Corrected',
  },
]

export const domainQuality: DomainQuality[] = [
  { domain: 'Member Enrollment', completeness: 96.1, validity: 98.7, consistency: 94.2, freshness: 99.1, uniqueness: 99.8, totalRecords: 142300, failedRecords: 847 },
  { domain: 'Medical Claims', completeness: 93.4, validity: 97.2, consistency: 90.1, freshness: 95.8, uniqueness: 99.1, totalRecords: 1284000, failedRecords: 7820 },
  { domain: 'Pharmacy Claims', completeness: 97.8, validity: 99.1, consistency: 96.3, freshness: 98.2, uniqueness: 99.9, totalRecords: 387000, failedRecords: 1140 },
  { domain: 'Provider Roster', completeness: 88.9, validity: 96.4, consistency: 87.5, freshness: 91.2, uniqueness: 98.7, totalRecords: 28400, failedRecords: 2210 },
  { domain: 'Authorization', completeness: 99.2, validity: 98.9, consistency: 98.1, freshness: 97.6, uniqueness: 100, totalRecords: 44100, failedRecords: 112 },
]
