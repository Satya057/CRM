import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { addIntegration, updateIntegration } from '../../store/slices/integrationsSlice'
import toast from 'react-hot-toast'
import { FiX } from 'react-icons/fi'
import { INTEGRATION_TYPES } from '../../utils/constants'

const IntegrationModal = ({ integration, onClose }) => {
  const dispatch = useDispatch()
  const [formData, setFormData] = useState({
    type: INTEGRATION_TYPES.HUBSPOT,
    name: '',
    webhookUrl: '',
    apiKey: '',
    apiSecret: '',
    settings: {},
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (integration) {
      setFormData({
        type: integration.type || INTEGRATION_TYPES.HUBSPOT,
        name: integration.name || '',
        webhookUrl: integration.webhookUrl || '',
        apiKey: integration.apiKey || '',
        apiSecret: integration.apiSecret || '',
        settings: integration.settings || {},
      })
    }
  }, [integration])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (integration?.id) {
        dispatch(
          updateIntegration({
            id: integration.id,
            updates: formData,
          })
        )
        toast.success('Integration updated successfully')
      } else {
        dispatch(addIntegration(formData))
        toast.success('Integration added successfully')
      }
      onClose()
    } catch (error) {
      toast.error('Failed to save integration')
    } finally {
      setLoading(false)
    }
  }

  const integrationFields = {
    [INTEGRATION_TYPES.HUBSPOT]: [
      { name: 'apiKey', label: 'API Key', type: 'text', required: true },
      { name: 'apiSecret', label: 'API Secret', type: 'password', required: true },
    ],
    [INTEGRATION_TYPES.SLACK]: [
      { name: 'webhookUrl', label: 'Webhook URL', type: 'url', required: true },
      { name: 'channel', label: 'Channel Name', type: 'text', required: false },
    ],
    [INTEGRATION_TYPES.ZAPIER]: [
      { name: 'webhookUrl', label: 'Webhook URL', type: 'url', required: true },
    ],
  }

  const fields = integrationFields[formData.type] || []

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            {integration?.id ? 'Edit Integration' : 'Add Integration'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Integration Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="input-field"
              disabled={!!integration?.id}
            >
              {Object.entries(INTEGRATION_TYPES).map(([key, value]) => (
                <option key={key} value={value}>
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Integration Name
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
              placeholder="My HubSpot Integration"
            />
          </div>

          {fields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {field.label} {field.required && <span className="text-red-500">*</span>}
              </label>
              <input
                type={field.type}
                required={field.required}
                value={formData[field.name] || ''}
                onChange={(e) =>
                  setFormData({ ...formData, [field.name]: e.target.value })
                }
                className="input-field"
                placeholder={`Enter ${field.label.toLowerCase()}`}
              />
            </div>
          ))}

          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> This is a frontend-only simulation. In a production
              environment, these credentials would be securely stored and validated on the backend.
            </p>
          </div>

          <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-200">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Saving...' : integration?.id ? 'Update Integration' : 'Add Integration'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default IntegrationModal

