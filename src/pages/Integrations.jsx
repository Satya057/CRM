import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addIntegration, updateIntegration, toggleIntegration } from '../store/slices/integrationsSlice'
import toast from 'react-hot-toast'
import { FiPlus, FiSettings, FiPower, FiTrash2 } from 'react-icons/fi'
import { INTEGRATION_TYPES } from '../utils/constants'
import IntegrationModal from '../components/Integrations/IntegrationModal'

const Integrations = () => {
  const dispatch = useDispatch()
  const { integrations } = useSelector((state) => state.integrations)
  const [showModal, setShowModal] = useState(false)
  const [editingIntegration, setEditingIntegration] = useState(null)

  const integrationTypes = {
    [INTEGRATION_TYPES.HUBSPOT]: {
      name: 'HubSpot',
      description: 'Sync leads and contacts with HubSpot CRM',
      icon: '🔗',
      color: 'bg-orange-100 text-orange-800',
    },
    [INTEGRATION_TYPES.SLACK]: {
      name: 'Slack',
      description: 'Get real-time notifications in Slack channels',
      icon: '💬',
      color: 'bg-purple-100 text-purple-800',
    },
    [INTEGRATION_TYPES.ZAPIER]: {
      name: 'Zapier',
      description: 'Connect with 5000+ apps via Zapier webhooks',
      icon: '⚡',
      color: 'bg-blue-100 text-blue-800',
    },
  }

  const handleCreateIntegration = () => {
    setEditingIntegration(null)
    setShowModal(true)
  }

  const handleEditIntegration = (integration) => {
    setEditingIntegration(integration)
    setShowModal(true)
  }

  const handleToggleIntegration = (id) => {
    dispatch(toggleIntegration(id))
    toast.success('Integration status updated')
  }

  const handleDeleteIntegration = (id) => {
    if (window.confirm('Are you sure you want to delete this integration?')) {
      // Delete logic would go here
      toast.success('Integration deleted')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Integrations</h1>
          <p className="text-gray-600 mt-1">Connect with third-party tools and services</p>
        </div>
        <button onClick={handleCreateIntegration} className="btn-primary flex items-center gap-2">
          <FiPlus className="w-5 h-5" />
          Add Integration
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 mb-4">No integrations configured</p>
            <button onClick={handleCreateIntegration} className="btn-primary">
              Add Your First Integration
            </button>
          </div>
        ) : (
          integrations.map((integration) => {
            const typeInfo = integrationTypes[integration.type] || {
              name: integration.type,
              description: 'Custom integration',
              icon: '🔌',
              color: 'bg-gray-100 text-gray-800',
            }

            return (
              <div key={integration.id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{typeInfo.icon}</div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{typeInfo.name}</h3>
                      <p className="text-sm text-gray-500">{typeInfo.description}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      integration.active
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {integration.active ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  {integration.webhookUrl && (
                    <div className="text-sm">
                      <p className="text-gray-600">Webhook URL:</p>
                      <p className="text-gray-900 font-mono text-xs truncate">
                        {integration.webhookUrl}
                      </p>
                    </div>
                  )}
                  {integration.apiKey && (
                    <div className="text-sm">
                      <p className="text-gray-600">API Key:</p>
                      <p className="text-gray-900 font-mono text-xs">
                        {integration.apiKey.substring(0, 10)}...
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleToggleIntegration(integration.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      integration.active
                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    <FiPower className="w-4 h-4" />
                    {integration.active ? 'Disable' : 'Enable'}
                  </button>
                  <button
                    onClick={() => handleEditIntegration(integration)}
                    className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                    title="Edit"
                  >
                    <FiSettings className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteIntegration(integration.id)}
                    className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                    title="Delete"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Available Integrations */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Available Integrations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(integrationTypes).map(([type, info]) => {
            const exists = integrations.some((int) => int.type === type)
            return (
              <div
                key={type}
                className={`p-4 border-2 border-dashed rounded-lg ${
                  exists ? 'border-gray-200 opacity-50' : 'border-gray-300 hover:border-primary-300'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{info.icon}</span>
                  <div>
                    <h3 className="font-medium text-gray-900">{info.name}</h3>
                    <p className="text-xs text-gray-500">{info.description}</p>
                  </div>
                </div>
                {!exists && (
                  <button
                    onClick={() => {
                      setEditingIntegration({ type })
                      setShowModal(true)
                    }}
                    className="mt-3 w-full btn-secondary text-sm"
                  >
                    Configure
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {showModal && (
        <IntegrationModal
          integration={editingIntegration}
          onClose={() => {
            setShowModal(false)
            setEditingIntegration(null)
          }}
        />
      )}
    </div>
  )
}

export default Integrations

