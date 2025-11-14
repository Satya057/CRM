import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import { FiExternalLink } from 'react-icons/fi'
import {
  ACTIVITY_TYPES,
  ACTIVITY_TYPE_LABELS,
  ACTIVITY_TYPE_ICONS,
} from '../utils/constants'

const Activities = () => {
  const navigate = useNavigate()
  const { activities } = useSelector((state) => state.activities)
  const { leads } = useSelector((state) => state.leads)
  const { user } = useSelector((state) => state.auth)

  const filteredActivities = useMemo(() => {
    let filtered = [...activities]

    // Filter by user role
    if (user?.role === 'sales_executive') {
      filtered = filtered.filter((a) => a.userId === user.id)
    }

    return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [activities, user])

  const getLeadName = (leadId) => {
    const lead = leads.find((l) => l.id === leadId)
    return lead?.name || 'Unknown Lead'
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Activities</h1>
        <p className="text-gray-600 mt-1">View all activities across your leads</p>
      </div>

      <div className="card">
        <div className="space-y-4">
          {filteredActivities.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No activities found</p>
            </div>
          ) : (
            filteredActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">
                      {ACTIVITY_TYPE_ICONS[activity.type] || '📝'}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-gray-900">
                          {ACTIVITY_TYPE_LABELS[activity.type] || activity.type}
                        </p>
                        <button
                          onClick={() => navigate(`/leads/${activity.leadId}`)}
                          className="text-primary-600 hover:text-primary-700 flex items-center gap-1 text-sm"
                        >
                          {getLeadName(activity.leadId)}
                          <FiExternalLink className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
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
  )
}

export default Activities

