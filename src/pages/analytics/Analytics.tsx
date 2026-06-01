import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts'
import { Card, StatCard } from '../../components/ui/Card'
import { TrendingUp, Mail, MessageSquare, BarChart3 } from 'lucide-react'

const deliveryData = [
  { month: 'Jan', email: 18400, mail: 42100, sms: 9200, portal: 11300 },
  { month: 'Feb', email: 19100, mail: 39800, sms: 10100, portal: 12400 },
  { month: 'Mar', email: 21200, mail: 44300, sms: 11800, portal: 13900 },
  { month: 'Apr', email: 23800, mail: 41200, sms: 13100, portal: 15200 },
  { month: 'May', email: 24100, mail: 38900, sms: 14200, portal: 16800 },
]

const engagementData = [
  { name: 'Week 1', open: 62, click: 18, response: 8 },
  { name: 'Week 2', open: 58, click: 21, response: 11 },
  { name: 'Week 3', open: 71, click: 24, response: 14 },
  { name: 'Week 4', open: 68, click: 22, response: 12 },
]

const commTypeData = [
  { name: 'EOB', value: 38 },
  { name: 'Care Gap', value: 22 },
  { name: 'Annual Notice', value: 18 },
  { name: 'Denial', value: 11 },
  { name: 'Welcome', value: 7 },
  { name: 'Other', value: 4 },
]

const COLORS = ['#2563EB', '#16A34A', '#D97706', '#DC2626', '#7C3AED', '#6B7280']

export function Analytics() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Analytics</h1>
        <p className="text-sm text-gray-500 mt-0.5">End-to-end delivery observability and engagement analytics</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Sent (May)" value="94,000" sub="+8.2% vs Apr" accent="blue" trend={{ value: 8.2, label: 'vs last month' }} icon={<Mail className="h-5 w-5" />} />
        <StatCard label="Delivery Rate" value="98.7%" sub="All channels" accent="green" icon={<TrendingUp className="h-5 w-5" />} />
        <StatCard label="Avg Open Rate" value="64.8%" sub="Email & Portal" accent="blue" icon={<MessageSquare className="h-5 w-5" />} />
        <StatCard label="Response Rate" value="11.4%" sub="Across campaigns" accent="blue" icon={<BarChart3 className="h-5 w-5" />} />
      </div>

      <div className="grid grid-cols-2 gap-5 mb-5">
        <Card>
          <p className="text-sm font-semibold text-gray-700 mb-4">Communications by Channel — Last 5 Months</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deliveryData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: number) => v.toLocaleString()} />
                <Bar dataKey="mail" name="Mail" fill="#94A3B8" radius={[2, 2, 0, 0]} />
                <Bar dataKey="email" name="Email" fill="#2563EB" radius={[2, 2, 0, 0]} />
                <Bar dataKey="portal" name="Portal" fill="#7C3AED" radius={[2, 2, 0, 0]} />
                <Bar dataKey="sms" name="SMS" fill="#16A34A" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <p className="text-sm font-semibold text-gray-700 mb-4">Communication Mix</p>
          <div className="flex items-center gap-4 h-56">
            <ResponsiveContainer width="55%" height="100%">
              <PieChart>
                <Pie data={commTypeData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={2}>
                  {commTypeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v: number) => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {commTypeData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2 text-xs">
                  <div className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: COLORS[i] }} />
                  <span className="text-gray-600">{d.name}</span>
                  <span className="font-semibold text-gray-900 ml-auto">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <p className="text-sm font-semibold text-gray-700 mb-4">Weekly Engagement — Email & Portal</p>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={engagementData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} unit="%" />
              <Tooltip formatter={(v: number) => `${v}%`} />
              <Line type="monotone" dataKey="open" name="Open Rate" stroke="#2563EB" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="click" name="Click Rate" stroke="#16A34A" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="response" name="Response Rate" stroke="#D97706" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-4 mt-2 justify-center">
          {[['Open Rate', '#2563EB'], ['Click Rate', '#16A34A'], ['Response Rate', '#D97706']].map(([l, c]) => (
            <div key={l} className="flex items-center gap-1.5 text-xs text-gray-500">
              <div className="h-2 w-4 rounded-full" style={{ background: c }} />{l}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
