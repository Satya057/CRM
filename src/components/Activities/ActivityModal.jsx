import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addActivity } from '../../store/slices/activitiesSlice'
import { addNotification } from '../../store/slices/notificationsSlice'
import toast from 'react-hot-toast'
import { FiX } from 'react-icons/fi'
import { ACTIVITY_TYPES, ACTIVITY_TYPE_LABELS, NOTIFICATION_TYPES } from '../../utils/constants'

const ActivityModal = ({ leadId, onClose }) => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const [formData, setFormData] = useState({
    type: ACTIVITY_TYPES.NOTE,
    description: '',
    duration: '',
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      dispatch(
        addActivity({
          leadId,
          type: formData.type,
          description: formData.description,
          duration: formData.duration ? parseInt(formData.duration) : null,
          userId: user.id,
          userName: user.name,
        })
      )

      // Add notification
      dispatch(
        addNotification({
          type: NOTIFICATION_TYPES.ACTIVITY_ADDED,
          title: 'New Activity Added',
          message: `A new ${ACTIVITY_TYPE_LABELS[formData.type]} was added`,
          userId: user.id,
        })
      )

      toast.success('Activity added successfully')
      onClose()
    } catch (error) {
      toast.error('Failed to add activity')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full">
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Add Activity</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Activity Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="input-field"
            >
              {Object.entries(ACTIVITY_TYPE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field"
              rows="4"
              placeholder="Enter activity description..."
            />
          </div>

          {(formData.type === ACTIVITY_TYPES.CALL || formData.type === ACTIVITY_TYPES.MEETING) && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duration (minutes)
              </label>
              <input
                type="number"
                min="1"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="input-field"
                placeholder="30"
              />
            </div>
          )}

          <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-200">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Adding...' : 'Add Activity'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ActivityModal

