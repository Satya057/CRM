import { useSelector } from 'react-redux'
import { useMemo } from 'react'
import { format } from 'date-fns'
import {
  FiUser,
  FiTrendingUp,
  FiDollarSign,
  FiBarChart,
  FiCheckCircle,
  FiXCircle,
} from 'react-icons/fi'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { LEAD_STATUS, LEAD_STATUS_LABELS, LEAD_STATUS_COLORS } from '../utils/constants'

const Dashboard = () => {
  const { leads } = useSelector((state) => state.leads)
  const { activities } = useSelector((state) => state.activities)
  const { user } = useSelector((state) => state.auth)

  // Calculate statistics
  const stats = useMemo(() => {
    const totalLeads = leads.length
    const newLeads = leads.filter((l) => l.status === LEAD_STATUS.NEW).length
    const qualifiedLeads = leads.filter((l) => l.status === LEAD_STATUS.QUALIFIED).length
    const wonLeads = leads.filter((l) => l.status === LEAD_STATUS.WON).length
    const lostLeads = leads.filter((l) => l.status === LEAD_STATUS.LOST).length
    const conversionRate = totalLeads > 0 ? ((wonLeads / totalLeads) * 100).toFixed(1) : 0
    const totalValue = leads.reduce((sum, lead) => sum + (parseFloat(lead.value) || 0), 0)
    const wonValue = leads
      .filter((l) => l.status === LEAD_STATUS.WON)
      .reduce((sum, lead) => sum + (parseFloat(lead.value) || 0), 0)

    // Filter leads based on user role
    let filteredLeads = leads
    if (user?.role === 'sales_executive') {
      filteredLeads = leads.filter((l) => l.assignedTo === user.id)
    }

    return {
      totalLeads: filteredLeads.length,
      newLeads: filteredLeads.filter((l) => l.status === LEAD_STATUS.NEW).length,
      qualifiedLeads: filteredLeads.filter((l) => l.status === LEAD_STATUS.QUALIFIED).length,
      wonLeads: filteredLeads.filter((l) => l.status === LEAD_STATUS.WON).length,
      lostLeads: filteredLeads.filter((l) => l.status === LEAD_STATUS.LOST).length,
      conversionRate,
      totalValue,
      wonValue,
      totalActivities: activities.length,
    }
  }, [leads, activities, user])

  // Prepare chart data
  const statusDistribution = useMemo(() => {
    const statusCounts = {}
    Object.values(LEAD_STATUS).forEach((status) => {
      statusCounts[status] = 0
    })

    let filteredLeads = leads
    if (user?.role === 'sales_executive') {
      filteredLeads = leads.filter((l) => l.assignedTo === user.id)
    }

    filteredLeads.forEach((lead) => {
      statusCounts[lead.status] = (statusCounts[lead.status] || 0) + 1
    })

    return Object.entries(statusCounts).map(([status, count]) => ({
      name: LEAD_STATUS_LABELS[status],
      value: count,
    }))
  }, [leads, user])

  const monthlyData = useMemo(() => {
    const months = {}
    let filteredLeads = leads
    if (user?.role === 'sales_executive') {
      filteredLeads = leads.filter((l) => l.assignedTo === user.id)
    }

    filteredLeads.forEach((lead) => {
      const month = format(new Date(lead.createdAt), 'MMM yyyy')
      if (!months[month]) {
        months[month] = { month, leads: 0, value: 0 }
      }
      months[month].leads += 1
      months[month].value += parseFloat(lead.value) || 0
    })

    return Object.values(months).slice(-6)
  }, [leads, user])

  const recentLeads = useMemo(() => {
    let filteredLeads = [...leads]
    if (user?.role === 'sales_executive') {
      filteredLeads = leads.filter((l) => l.assignedTo === user.id)
    }
    return filteredLeads
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
  }, [leads, user])

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, {user?.name}!</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Leads</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalLeads}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <FiUser className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">New Leads</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.newLeads}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <FiTrendingUp className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ${stats.totalValue.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <FiDollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Conversion Rate</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{stats.conversionRate}%</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <FiBarChart className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Lead Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Trends */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Monthly Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="leads" stroke="#3b82f6" name="Leads" />
              <Line type="monotone" dataKey="value" stroke="#10b981" name="Value ($)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Lead Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statusDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Win/Loss Ratio */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Win/Loss Analysis</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <FiCheckCircle className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-medium text-gray-900">Won Leads</p>
                  <p className="text-sm text-gray-600">
                    ${stats.wonValue.toLocaleString()} value
                  </p>
                </div>
              </div>
              <p className="text-2xl font-bold text-green-600">{stats.wonLeads}</p>
            </div>
            <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
              <div className="flex items-center gap-3">
                <FiXCircle className="w-6 h-6 text-red-600" />
                <div>
                  <p className="font-medium text-gray-900">Lost Leads</p>
                  <p className="text-sm text-gray-600">Need follow-up</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-red-600">{stats.lostLeads}</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Conversion Rate</p>
              <div className="flex items-center justify-between">
                <p className="text-2xl font-bold text-blue-600">{stats.conversionRate}%</p>
                <p className="text-sm text-gray-600">
                  {stats.wonLeads} of {stats.totalLeads} leads
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Leads */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Leads</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Name</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Company</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Value</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentLeads.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-8 text-gray-500">
                    No leads found
                  </td>
                </tr>
              ) : (
                recentLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900">{lead.name}</p>
                      <p className="text-sm text-gray-500">{lead.email}</p>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{lead.company || 'N/A'}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          LEAD_STATUS_COLORS[lead.status] || 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {LEAD_STATUS_LABELS[lead.status] || lead.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">
                      ${parseFloat(lead.value || 0).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {format(new Date(lead.createdAt), 'MMM dd, yyyy')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

