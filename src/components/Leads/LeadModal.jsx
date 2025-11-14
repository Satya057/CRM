import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addLead, updateLead } from '../../store/slices/leadsSlice'
import { addNotification } from '../../store/slices/notificationsSlice'
import { addActivity } from '../../store/slices/activitiesSlice'
import { storage } from '../../utils/localStorage'
import toast from 'react-hot-toast'
import { FiX } from 'react-icons/fi'
import { LEAD_STATUS, NOTIFICATION_TYPES, ACTIVITY_TYPES } from '../../utils/constants'

const LeadModal = ({ lead, onClose }) => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    status: LEAD_STATUS.NEW,
    value: '',
    assignedTo: user?.id || '',
    notes: '',
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (lead) {
      setFormData({
        name: lead.name || '',
        email: lead.email || '',
        phone: lead.phone || '',
        company: lead.company || '',
        status: lead.status || LEAD_STATUS.NEW,
        value: lead.value || '',
        assignedTo: lead.assignedTo || user?.id || '',
        notes: lead.notes || '',
      })
    }
  }, [lead, user])

  const allUsers = () => {
    return storage.getUsers()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (lead) {
        // Update existing lead
        dispatch(
          updateLead({
            id: lead.id,
            updates: {
              ...formData,
              value: parseFloat(formData.value) || 0,
              changedBy: user.id,
            },
          })
        )

        // Add activity
        dispatch(
          addActivity({
            leadId: lead.id,
            type: ACTIVITY_TYPES.NOTE,
            description: 'Lead information updated',
            userId: user.id,
            userName: user.name,
          })
        )

        // Add notification if assigned to different user
        if (formData.assignedTo !== lead.assignedTo) {
          dispatch(
            addNotification({
              type: NOTIFICATION_TYPES.LEAD_ASSIGNED,
              title: 'Lead Assigned',
              message: `${formData.name} has been assigned to you`,
              userId: formData.assignedTo,
            })
          )
        }

        toast.success('Lead updated successfully')
      } else {
        // Create new lead
        const newLead = {
          ...formData,
          value: parseFloat(formData.value) || 0,
        }
        dispatch(addLead(newLead))

        // Add activity
        dispatch(
          addActivity({
            leadId: Date.now().toString(),
            type: ACTIVITY_TYPES.NOTE,
            description: 'New lead created',
            userId: user.id,
            userName: user.name,
          })
        )

        // Add notification
        if (formData.assignedTo && formData.assignedTo !== user.id) {
          dispatch(
            addNotification({
              type: NOTIFICATION_TYPES.NEW_LEAD,
              title: 'New Lead Assigned',
              message: `${formData.name} has been assigned to you`,
              userId: formData.assignedTo,
            })
          )
        }

        toast.success('Lead created successfully')
      }
      onClose()
    } catch (error) {
      toast.error('Failed to save lead')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            {lead ? 'Edit Lead' : 'Create New Lead'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-field"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-field"
                placeholder="+1 234 567 8900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="input-field"
                placeholder="Company Name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="input-field"
              >
                {Object.entries(LEAD_STATUS).map(([key, value]) => (
                  <option key={key} value={value}>
                    {value.charAt(0).toUpperCase() + value.slice(1).replace('_', ' ')}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Value ($)</label>
              <input
                type="number"
                step="0.01"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                className="input-field"
                placeholder="0.00"
              />
            </div>

            {user?.role !== 'sales_executive' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assign To
                </label>
                <select
                  value={formData.assignedTo}
                  onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                  className="input-field"
                >
                  <option value="">Unassigned</option>
                  {allUsers().map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.role})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="input-field"
              rows="4"
              placeholder="Additional notes about this lead..."
            />
          </div>

          <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-200">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Saving...' : lead ? 'Update Lead' : 'Create Lead'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LeadModal

