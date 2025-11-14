import { useState, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { addLead, updateLead, deleteLead, setFilters } from '../store/slices/leadsSlice'
import { addNotification } from '../store/slices/notificationsSlice'
import { addActivity } from '../store/slices/activitiesSlice'
import { storage } from '../utils/localStorage'
import toast from 'react-hot-toast'
import { FiPlus, FiSearch, FiFilter, FiEdit, FiTrash2, FiEye } from 'react-icons/fi'
import { format } from 'date-fns'
import {
  LEAD_STATUS,
  LEAD_STATUS_LABELS,
  LEAD_STATUS_COLORS,
  ACTIVITY_TYPES,
  NOTIFICATION_TYPES,
} from '../utils/constants'
import LeadModal from '../components/Leads/LeadModal'

const Leads = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { leads, filters } = useSelector((state) => state.leads)
  const { user } = useSelector((state) => state.auth)
  const [showModal, setShowModal] = useState(false)
  const [editingLead, setEditingLead] = useState(null)

  // Get all users for assignment dropdown
  const allUsers = useMemo(() => {
    return storage.getUsers()
  }, [])

  // Filter leads based on role and filters
  const filteredLeads = useMemo(() => {
    let filtered = [...leads]

    // Role-based filtering
    if (user?.role === 'sales_executive') {
      filtered = filtered.filter((lead) => lead.assignedTo === user.id)
    }

    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter((lead) => lead.status === filters.status)
    }

    // Assigned to filter
    if (filters.assignedTo !== 'all') {
      filtered = filtered.filter((lead) => lead.assignedTo === filters.assignedTo)
    }

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(
        (lead) =>
          lead.name?.toLowerCase().includes(searchLower) ||
          lead.email?.toLowerCase().includes(searchLower) ||
          lead.company?.toLowerCase().includes(searchLower) ||
          lead.phone?.toLowerCase().includes(searchLower)
      )
    }

    return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [leads, filters, user])

  const handleCreateLead = () => {
    setEditingLead(null)
    setShowModal(true)
  }

  const handleEditLead = (lead) => {
    setEditingLead(lead)
    setShowModal(true)
  }

  const handleDeleteLead = (leadId) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      dispatch(deleteLead(leadId))
      toast.success('Lead deleted successfully')
    }
  }

  const handleStatusChange = (leadId, newStatus) => {
    const lead = leads.find((l) => l.id === leadId)
    if (lead) {
      dispatch(
        updateLead({
          id: leadId,
          updates: {
            status: newStatus,
            changedBy: user.id,
          },
        })
      )

      // Add activity
      dispatch(
        addActivity({
          leadId,
          type: ACTIVITY_TYPES.STATUS_CHANGE,
          description: `Status changed from ${LEAD_STATUS_LABELS[lead.status]} to ${LEAD_STATUS_LABELS[newStatus]}`,
          userId: user.id,
          userName: user.name,
        })
      )

      // Add notification
      dispatch(
        addNotification({
          type: NOTIFICATION_TYPES.STATUS_CHANGED,
          title: 'Lead Status Updated',
          message: `${lead.name}'s status changed to ${LEAD_STATUS_LABELS[newStatus]}`,
          userId: lead.assignedTo,
        })
      )

      toast.success('Lead status updated')
    }
  }

  const getUserName = (userId) => {
    const users = storage.getUsers()
    const user = users.find((u) => u.id === userId)
    return user?.name || 'Unassigned'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leads</h1>
          <p className="text-gray-600 mt-1">Manage your sales pipeline</p>
        </div>
        <button onClick={handleCreateLead} className="btn-primary flex items-center gap-2">
          <FiPlus className="w-5 h-5" />
          Add New Lead
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search leads..."
              value={filters.search}
              onChange={(e) => dispatch(setFilters({ search: e.target.value }))}
              className="input-field pl-10"
            />
          </div>

          <select
            value={filters.status}
            onChange={(e) => dispatch(setFilters({ status: e.target.value }))}
            className="input-field"
          >
            <option value="all">All Statuses</option>
            {Object.entries(LEAD_STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>

          {user?.role !== 'sales_executive' && (
            <select
              value={filters.assignedTo}
              onChange={(e) => dispatch(setFilters({ assignedTo: e.target.value }))}
              className="input-field"
            >
              <option value="all">All Users</option>
              {allUsers.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          )}

          <button
            onClick={() => dispatch(setFilters({ status: 'all', assignedTo: 'all', search: '' }))}
            className="btn-secondary flex items-center justify-center gap-2"
          >
            <FiFilter className="w-4 h-4" />
            Clear Filters
          </button>
        </div>
      </div>

      {/* Leads Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Name</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Company</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Value</th>
                {user?.role !== 'sales_executive' && (
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                    Assigned To
                  </th>
                )}
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Date</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.length === 0 ? (
                <tr>
                  <td
                    colSpan={user?.role !== 'sales_executive' ? 7 : 6}
                    className="text-center py-8 text-gray-500"
                  >
                    No leads found
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <p className="font-medium text-gray-900">{lead.name}</p>
                      <p className="text-sm text-gray-500">{lead.email}</p>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{lead.company || 'N/A'}</td>
                    <td className="py-3 px-4">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        className={`px-2 py-1 rounded-full text-xs font-medium border-0 ${
                          LEAD_STATUS_COLORS[lead.status] || 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {Object.entries(LEAD_STATUS_LABELS).map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">
                      ${parseFloat(lead.value || 0).toLocaleString()}
                    </td>
                    {user?.role !== 'sales_executive' && (
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {getUserName(lead.assignedTo)}
                      </td>
                    )}
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {format(new Date(lead.createdAt), 'MMM dd, yyyy')}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => navigate(`/leads/${lead.id}`)}
                          className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
                          title="View Details"
                        >
                          <FiEye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEditLead(lead)}
                          className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                          title="Edit"
                        >
                          <FiEdit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteLead(lead.id)}
                          className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <LeadModal
          lead={editingLead}
          onClose={() => {
            setShowModal(false)
            setEditingLead(null)
          }}
        />
      )}
    </div>
  )
}

export default Leads

