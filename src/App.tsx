import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Shell } from './components/layout/Shell'
import { useRoleStore } from './store/roleStore'
import { CustomerSearch } from './pages/customers/CustomerSearch'
import { Customer360 } from './pages/customers/Customer360'
import { AgentDesktop } from './pages/agent-desktop/AgentDesktop'
import { QualityDashboard } from './pages/data-quality/QualityDashboard'
import { AuditTrail } from './pages/audit/AuditTrail'
import { ContentLibrary } from './pages/content/ContentLibrary'
import { Campaigns } from './pages/campaigns/Campaigns'
import { CaseList } from './pages/cases/CaseList'
import { Analytics } from './pages/analytics/Analytics'
import { Placeholder } from './pages/Placeholder'

function DefaultRedirect() {
  const { role } = useRoleStore()
  const defaultRoutes: Record<string, string> = {
    agent: '/agent-desktop',
    compliance: '/data-quality',
    campaign: '/campaigns',
  }
  return <Navigate to={defaultRoutes[role]} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Shell />}>
          <Route index element={<DefaultRedirect />} />
          <Route path="agent-desktop" element={<AgentDesktop />} />
          <Route path="customers" element={<CustomerSearch />} />
          <Route path="customers/:id" element={<Customer360 />} />
          <Route path="cases" element={<CaseList />} />
          <Route path="communications" element={<Placeholder title="Communications" description="Batch and on-demand communication history across all channels." />} />
          <Route path="data-quality" element={<QualityDashboard />} />
          <Route path="audit" element={<AuditTrail />} />
          <Route path="content" element={<ContentLibrary />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="segments" element={<Placeholder title="Audience Segments" description="Build and manage audience segments for targeting." />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="reports" element={<Placeholder title="Reports" description="Custom reports, dashboards, and scheduled exports." />} />
          <Route path="settings" element={<Placeholder title="Settings" description="Platform configuration, users, roles, and integrations." />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
