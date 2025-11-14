import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedLead, updateLead } from '../store/slices/leadsSlice'
import { addActivity } from '../store/slices/activitiesSlice'
import { addNotification } from '../store/slices/notificationsSlice'
import { storage } from '../utils/localStorage'
import toast from 'react-hot-toast'
import { FiArrowLeft, FiEdit, FiMail, FiPhone, FiBriefcase, FiDollarSign } from 'react-icons/fi'
import { format } from 'date-fns'
import {
  LEAD_STATUS,
  LEAD_STATUS_LABELS,
  LEAD_STATUS_COLORS,
  ACTIVITY_TYPES,
  ACTIVITY_TYPE_LABELS,
  ACTIVITY_TYPE_ICONS,
  NOTIFICATION_TYPES,
} from '../utils/constants'
import ActivityModal from '../components/Activities/ActivityModal'

const LeadDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { leads } = useSelector((state) => state.leads)
  const { activities } = useSelector((state) => state.activities)
  const { user } = useSelector((state) => state.auth)
  const [showActivityModal, setShowActivityModal] = useState(false)

  const lead = leads.find((l) => l.id === id)
  const leadActivities = activities.filter((a) => a.leadId === id)

  useEffect(() => {
    if (lead) {
      dispatch(setSelectedLead(lead))
    }
  }, [lead, dispatch])

  if (!lead) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Lead not found</p>
        <button onClick={() => navigate('/leads')} className="btn-primary mt-4">
          Back to Leads
        </button>
      </div>
    )
  }

  const getUserName = (userId) => {
    const users = storage.getUsers()
    const foundUser = users.find((u) => u.id === userId)
    return foundUser?.name || 'Unknown'
  }

  const handleStatusChange = (newStatus) => {
    dispatch(
      updateLead({
        id: lead.id,
        updates: {
          status: newStatus,
          changedBy: user.id,
        },
      })
    )

    dispatch(
      addActivity({
        leadId: lead.id,
        type: ACTIVITY_TYPES.STATUS_CHANGE,
        description: `Status changed from ${LEAD_STATUS_LABELS[lead.status]} to ${LEAD_STATUS_LABELS[newStatus]}`,
        userId: user.id,
        userName: user.name,
      })
    )

    dispatch(
      addNotification({
        type: NOTIFICATION_TYPES.STATUS_CHANGED,
        title: 'Lead Status Updated',
        message: `${lead.name}'s status changed to ${LEAD_STATUS_LABELS[newStatus]}`,
        userId: lead.assignedTo,
      })
    )

    toast.success('Status updated successfully')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/leads')}
            className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <FiArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{lead.name}</h1>
            <p className="text-gray-600 mt-1">{lead.company || 'No company'}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={lead.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className={`px-4 py-2 rounded-lg font-medium border-0 ${
              LEAD_STATUS_COLORS[lead.status] || 'bg-gray-100 text-gray-800'
            }`}
          >
            {Object.entries(LEAD_STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lead Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contact Information */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FiMail className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-gray-900">{lead.email}</p>
                </div>
              </div>
              {lead.phone && (
                <div className="flex items-center gap-3">
                  <FiPhone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-medium text-gray-900">{lead.phone}</p>
                  </div>
                </div>
              )}
              {lead.company && (
                <div className="flex items-center gap-3">
                  <FiBriefcase className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Company</p>
                    <p className="font-medium text-gray-900">{lead.company}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <FiDollarSign className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Value</p>
                  <p className="font-medium text-gray-900">
                    ${parseFloat(lead.value || 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          {lead.notes && (
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Notes</h2>
              <p className="text-gray-700 whitespace-pre-wrap">{lead.notes}</p>
            </div>
          )}

          {/* Activity Timeline */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Activity Timeline</h2>
              <button onClick={() => setShowActivityModal(true)} className="btn-primary">
                Add Activity
              </button>
            </div>

            <div className="space-y-4">
              {leadActivities.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No activities yet</p>
              ) : (
                leadActivities
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .map((activity) => (
                    <div key={activity.id} className="flex gap-4 pb-4 border-b border-gray-100 last:border-0">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-xl">
                            {ACTIVITY_TYPE_ICONS[activity.type] || '📝'}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900">
                              {ACTIVITY_TYPE_LABELS[activity.type] || activity.type}
                            </p>
                            <p className="text-sm text-gray-500">
                              by {activity.userName || 'Unknown'} •{' '}
                              {format(new Date(activity.createdAt), 'MMM dd, yyyy HH:mm')}
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-700 mt-2">{activity.description}</p>
                        {activity.duration && (
                          <p className="text-sm text-gray-500 mt-1">
                            Duration: {activity.duration} minutes
                          </p>
                        )}
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Lead Details */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Lead Details</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span
                  className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-medium ${
                    LEAD_STATUS_COLORS[lead.status] || 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {LEAD_STATUS_LABELS[lead.status]}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Assigned To</p>
                <p className="font-medium text-gray-900 mt-1">
                  {getUserName(lead.assignedTo) || 'Unassigned'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Created</p>
                <p className="font-medium text-gray-900 mt-1">
                  {format(new Date(lead.createdAt), 'MMM dd, yyyy')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Last Updated</p>
                <p className="font-medium text-gray-900 mt-1">
                  {format(new Date(lead.updatedAt || lead.createdAt), 'MMM dd, yyyy')}
                </p>
              </div>
            </div>
          </div>

          {/* History */}
          {lead.history && lead.history.length > 0 && (
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">History</h2>
              <div className="space-y-3">
                {lead.history
                  .sort((a, b) => new Date(b.changedAt) - new Date(a.changedAt))
                  .map((entry, index) => (
                    <div key={index} className="text-sm">
                      <p className="text-gray-700">
                        {entry.type === 'status_change' && (
                          <>
                            Status changed from{' '}
                            <span className="font-medium">{entry.oldValue}</span> to{' '}
                            <span className="font-medium">{entry.newValue}</span>
                          </>
                        )}
                        {entry.type === 'assignment_change' && (
                          <>
                            Assigned from{' '}
                            <span className="font-medium">{getUserName(entry.oldValue)}</span> to{' '}
                            <span className="font-medium">{getUserName(entry.newValue)}</span>
                          </>
                        )}
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        {format(new Date(entry.changedAt), 'MMM dd, yyyy HH:mm')}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {showActivityModal && (
        <ActivityModal
          leadId={lead.id}
          onClose={() => setShowActivityModal(false)}
        />
      )}
    </div>
  )
}

export default LeadDetail

