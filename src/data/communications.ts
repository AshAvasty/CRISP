export type CommChannel = 'Mail' | 'Email' | 'SMS' | 'Portal' | 'Print'
export type CommStatus = 'Delivered' | 'Opened' | 'Bounced' | 'Pending' | 'Failed' | 'Printed'
export type CommType =
  | 'EOB'
  | 'Denial Letter'
  | 'Annual Notice of Change'
  | 'Welcome Kit'
  | 'Care Gap Alert'
  | 'Prior Auth Approval'
  | 'Prior Auth Denial'
  | 'Enrollment Confirmation'
  | 'Premium Invoice'
  | 'ID Card'

export interface Communication {
  id: string
  memberId: string
  type: CommType
  channel: CommChannel
  status: CommStatus
  sentDate: string
  subject: string
  contentVersion: string
  templateId: string
  approvedBy: string
  deliveryMethod: string
  claimRef?: string
  previewText: string
  dataSnapshot: Record<string, string>
}

export const communications: Communication[] = [
  {
    id: 'c001',
    memberId: 'm001',
    type: 'EOB',
    channel: 'Mail',
    status: 'Delivered',
    sentDate: '2025-05-15',
    subject: 'Explanation of Benefits — Dr. Whitfield Visit 05/02/2025',
    contentVersion: 'EOB-v3.4.1',
    templateId: 'TPL-EOB-PPO',
    approvedBy: 'Compliance Team',
    deliveryMethod: 'USPS First Class',
    claimRef: 'CLM-2025-048821',
    previewText: 'We processed your claim for services received on May 2, 2025. Plan paid $320.00. Your responsibility: $45.00 specialist copay.',
    dataSnapshot: { memberName: 'Margaret Thornton', planId: 'PLN-BCG-2024', claimAmount: '$365.00', planPaid: '$320.00', memberOwes: '$45.00' },
  },
  {
    id: 'c002',
    memberId: 'm001',
    type: 'Denial Letter',
    channel: 'Mail',
    status: 'Delivered',
    sentDate: '2025-04-20',
    subject: 'Claim Determination — Physical Therapy Authorization Required',
    contentVersion: 'DENIAL-v2.1.0',
    templateId: 'TPL-DENIAL-AUTH',
    approvedBy: 'Medical Review Board',
    deliveryMethod: 'USPS First Class',
    claimRef: 'CLM-2025-041109',
    previewText: 'Your claim for physical therapy services on April 15, 2025 has been denied. Reason: Prior authorization was not obtained. You may appeal within 60 days.',
    dataSnapshot: { memberName: 'Margaret Thornton', denialReason: 'No Prior Auth', serviceDate: '04/15/2025', appealDeadline: '06/19/2025' },
  },
  {
    id: 'c003',
    memberId: 'm001',
    type: 'Annual Notice of Change',
    channel: 'Mail',
    status: 'Delivered',
    sentDate: '2024-09-30',
    subject: '2025 Annual Notice of Change — Your BlueCare Gold PPO',
    contentVersion: 'ANOC-v1.0.2025',
    templateId: 'TPL-ANOC-PPO',
    approvedBy: 'Regulatory Affairs',
    deliveryMethod: 'USPS First Class',
    previewText: 'Important changes to your 2025 health plan. Your premium will change to $312/month effective January 1, 2025. Deductible remains $1,500 individual.',
    dataSnapshot: { memberName: 'Margaret Thornton', newPremium: '$312.00/mo', deductible: '$1,500', effectiveDate: '01/01/2025' },
  },
  {
    id: 'c004',
    memberId: 'm001',
    type: 'Care Gap Alert',
    channel: 'Email',
    status: 'Opened',
    sentDate: '2025-03-10',
    subject: 'Action Recommended: Diabetes Annual Eye Exam Due',
    contentVersion: 'CAREGAP-v1.2.0',
    templateId: 'TPL-CAREGAP-DIAB',
    approvedBy: 'Clinical Programs',
    deliveryMethod: 'SendGrid',
    previewText: 'Our records indicate you are due for your annual diabetic retinal eye exam. Schedule with an in-network ophthalmologist at no cost to you.',
    dataSnapshot: { memberName: 'Margaret', gapType: 'Diabetic Eye Exam', lastExam: 'More than 12 months ago', benefit: '$0 copay' },
  },
  {
    id: 'c005',
    memberId: 'm002',
    type: 'Welcome Kit',
    channel: 'Mail',
    status: 'Delivered',
    sentDate: '2024-01-03',
    subject: 'Bienvenido / Welcome to SelectCare Silver HMO',
    contentVersion: 'WELCOME-v2.0.ES',
    templateId: 'TPL-WELCOME-HMO-ES',
    approvedBy: 'Member Experience',
    deliveryMethod: 'USPS Priority',
    previewText: 'Welcome to SelectCare! Your coverage begins January 1, 2024. Enclosed: ID card, Summary of Benefits, provider directory, and preventive care schedule.',
    dataSnapshot: { memberName: 'Carlos Reyes', planName: 'SelectCare Silver HMO', effectiveDate: '01/01/2024', pcpName: 'Dr. Anita Patel' },
  },
  {
    id: 'c006',
    memberId: 'm002',
    type: 'Prior Auth Approval',
    channel: 'Mail',
    status: 'Delivered',
    sentDate: '2025-02-14',
    subject: 'Prior Authorization Approved — Orthopedic Surgery',
    contentVersion: 'PA-APPROVAL-v1.3',
    templateId: 'TPL-PA-APPROVAL',
    approvedBy: 'Medical Review Board',
    deliveryMethod: 'USPS First Class',
    claimRef: 'PA-2025-007741',
    previewText: 'Prior authorization has been approved for: Arthroscopic knee surgery (CPT 29881). Authorization valid through June 14, 2025. In-network facility required.',
    dataSnapshot: { memberName: 'Carlos Reyes', procedure: 'Arthroscopic Knee Surgery', cpt: '29881', authNumber: 'AUTH-2025-007741', validThrough: '06/14/2025' },
  },
  {
    id: 'c007',
    memberId: 'm003',
    type: 'EOB',
    channel: 'Portal',
    status: 'Opened',
    sentDate: '2025-05-20',
    subject: 'Explanation of Benefits — Cardiology Visit 05/08/2025',
    contentVersion: 'EOB-v3.4.1',
    templateId: 'TPL-EOB-MA',
    approvedBy: 'Compliance Team',
    deliveryMethod: 'Member Portal',
    claimRef: 'CLM-2025-051234',
    previewText: 'We processed your claim for cardiology services on May 8, 2025. Medicare paid $0. Plan paid $1,240.00. Your responsibility: $0.',
    dataSnapshot: { memberName: 'Patricia Nguyen', planId: 'PLN-MAP-2024', claimAmount: '$1,240.00', planPaid: '$1,240.00', memberOwes: '$0.00' },
  },
  {
    id: 'c008',
    memberId: 'm003',
    type: 'Annual Notice of Change',
    channel: 'Mail',
    status: 'Delivered',
    sentDate: '2024-09-30',
    subject: '2025 Annual Notice of Change — MediPrime Advantage Plus',
    contentVersion: 'ANOC-v1.0.2025-MA',
    templateId: 'TPL-ANOC-MA',
    approvedBy: 'Regulatory Affairs',
    deliveryMethod: 'USPS First Class',
    previewText: 'Important: Your 2025 Medicare Advantage plan is changing. Monthly premium: $0. Maximum out-of-pocket: $4,500. Part D formulary changes attached.',
    dataSnapshot: { memberName: 'Patricia Nguyen', premium: '$0/mo', moop: '$4,500', formularyChanges: 'Yes — 3 drugs affected' },
  },
  {
    id: 'c009',
    memberId: 'm004',
    type: 'Enrollment Confirmation',
    channel: 'Email',
    status: 'Opened',
    sentDate: '2024-02-28',
    subject: 'You\'re Enrolled — BlueCare Bronze HSA Effective March 1',
    contentVersion: 'ENROLL-v1.1.0',
    templateId: 'TPL-ENROLL-CONFIRM',
    approvedBy: 'Member Experience',
    deliveryMethod: 'SendGrid',
    previewText: 'Your BlueCare Bronze HSA coverage begins March 1, 2024. Your HSA contribution limit for 2024 is $4,150 (individual). ID cards will arrive by March 5.',
    dataSnapshot: { memberName: 'Derrick', effectiveDate: '03/01/2024', hsaLimit: '$4,150', idCardDelivery: '03/05/2024' },
  },
  {
    id: 'c010',
    memberId: 'm005',
    type: 'Premium Invoice',
    channel: 'Mail',
    status: 'Delivered',
    sentDate: '2025-05-01',
    subject: 'June 2025 Premium Invoice — SelectCare Gold PPO',
    contentVersion: 'INVOICE-v2.0.1',
    templateId: 'TPL-INVOICE-PPO',
    approvedBy: 'Billing Operations',
    deliveryMethod: 'USPS First Class',
    previewText: 'Your June 2025 premium is $487.00. Payment due June 1, 2025. Employee contribution: $122.00 (payroll deducted). Employer contribution: $365.00.',
    dataSnapshot: { memberName: 'Linda Kowalski', totalPremium: '$487.00', employeeShare: '$122.00', dueDate: '06/01/2025' },
  },
  {
    id: 'c011',
    memberId: 'm007',
    type: 'Care Gap Alert',
    channel: 'Mail',
    status: 'Delivered',
    sentDate: '2025-04-05',
    subject: 'Annual Wellness Visit Reminder — Schedule by June 30',
    contentVersion: 'CAREGAP-v1.2.0-MA',
    templateId: 'TPL-CAREGAP-AWV',
    approvedBy: 'Clinical Programs',
    deliveryMethod: 'USPS First Class',
    previewText: 'As a Medicare Advantage member, you are entitled to a free Annual Wellness Visit. Our records show you have not yet scheduled this for 2025. Please call Dr. Reeves.',
    dataSnapshot: { memberName: 'Dorothy Chambers', benefit: 'Free Annual Wellness Visit', deadline: '06/30/2025', pcpPhone: '(859) 555-0200' },
  },
  {
    id: 'c012',
    memberId: 'm009',
    type: 'EOB',
    channel: 'Portal',
    status: 'Delivered',
    sentDate: '2025-05-18',
    subject: 'Explanation of Benefits — Lab Work 05/05/2025',
    contentVersion: 'EOB-v3.4.1',
    templateId: 'TPL-EOB-PPO',
    approvedBy: 'Compliance Team',
    deliveryMethod: 'Member Portal',
    claimRef: 'CLM-2025-049977',
    previewText: 'We processed your claim for laboratory services on May 5, 2025. Plan paid $180.00. Your responsibility: $0 (deductible met).',
    dataSnapshot: { memberName: 'Robert Fitzgerald', planId: 'PLN-BCP-2024', claimAmount: '$180.00', planPaid: '$180.00', memberOwes: '$0.00' },
  },
]

export function getCommunicationsByMemberId(memberId: string): Communication[] {
  return communications.filter((c) => c.memberId === memberId)
}
