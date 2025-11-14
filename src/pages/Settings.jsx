import { useSelector } from 'react-redux'
import { FiUser, FiMail, FiShield, FiDatabase } from 'react-icons/fi'
import { format } from 'date-fns'
import { storage } from '../utils/localStorage'

const Settings = () => {
  const { user } = useSelector((state) => state.auth)
  const { leads } = useSelector((state) => state.leads)
  const { activities } = useSelector((state) => state.activities)
  const { notifications } = useSelector((state) => state.notifications)
  const { integrations } = useSelector((state) => state.integrations)

  const handleExportData = () => {
    const data = {
      leads: storage.getLeads(),
      activities: storage.getActivities(),
      notifications: storage.getNotifications(),
      integrations: storage.getIntegrations(),
      exportDate: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `crm-export-${format(new Date(), 'yyyy-MM-dd')}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleClearData = () => {
    if (
      window.confirm(
        'Are you sure you want to clear all data? This action cannot be undone!'
      )
    ) {
      storage.clear()
      window.location.reload()
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account and preferences</p>
      </div>

      {/* User Profile */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <FiUser className="w-5 h-5" />
          Profile Information
        </h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div>
              <p className="font-medium text-gray-900">{user?.name}</p>
              <p className="text-sm text-gray-500">{user?.email}</p>
              <p className="text-xs text-gray-400 capitalize mt-1">
                {user?.role?.replace('_', ' ')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Details */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <FiShield className="w-5 h-5" />
          Account Details
        </h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">Role</span>
            <span className="font-medium text-gray-900 capitalize">
              {user?.role?.replace('_', ' ')}
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">Member Since</span>
            <span className="font-medium text-gray-900">
              {user?.createdAt
                ? format(new Date(user.createdAt), 'MMM dd, yyyy')
                : 'N/A'}
            </span>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <FiDatabase className="w-5 h-5" />
          Data Management
        </h2>
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Storage Statistics</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-2xl font-bold text-gray-900">{leads.length}</p>
                <p className="text-xs text-gray-500">Leads</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{activities.length}</p>
                <p className="text-xs text-gray-500">Activities</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{notifications.length}</p>
                <p className="text-xs text-gray-500">Notifications</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{integrations.length}</p>
                <p className="text-xs text-gray-500">Integrations</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={handleExportData} className="btn-primary">
              Export Data
            </button>
            <button onClick={handleClearData} className="btn-secondary text-red-600 hover:bg-red-50">
              Clear All Data
            </button>
          </div>
        </div>
      </div>

      {/* System Information */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">System Information</h2>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">Storage Type</span>
            <span className="font-medium text-gray-900">Local Storage (Browser)</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600">Version</span>
            <span className="font-medium text-gray-900">1.0.0</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-gray-600">Environment</span>
            <span className="font-medium text-gray-900">Frontend Only</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings

