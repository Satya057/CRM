import { createSlice } from '@reduxjs/toolkit'
import { storage } from '../../utils/localStorage'

const initialState = {
  integrations: storage.getIntegrations(),
  loading: false,
  error: null,
}

const integrationsSlice = createSlice({
  name: 'integrations',
  initialState,
  reducers: {
    setIntegrations: (state, action) => {
      state.integrations = action.payload
      storage.setIntegrations(action.payload)
    },
    addIntegration: (state, action) => {
      const newIntegration = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        active: true,
      }
      state.integrations.push(newIntegration)
      storage.setIntegrations(state.integrations)
    },
    updateIntegration: (state, action) => {
      const { id, updates } = action.payload
      const integrationIndex = state.integrations.findIndex((int) => int.id === id)
      if (integrationIndex !== -1) {
        state.integrations[integrationIndex] = {
          ...state.integrations[integrationIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        }
        storage.setIntegrations(state.integrations)
      }
    },
    deleteIntegration: (state, action) => {
      state.integrations = state.integrations.filter((int) => int.id !== action.payload)
      storage.setIntegrations(state.integrations)
    },
    toggleIntegration: (state, action) => {
      const integration = state.integrations.find((int) => int.id === action.payload)
      if (integration) {
        integration.active = !integration.active
        integration.updatedAt = new Date().toISOString()
        storage.setIntegrations(state.integrations)
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
  },
})

export const {
  setIntegrations,
  addIntegration,
  updateIntegration,
  deleteIntegration,
  toggleIntegration,
  setLoading,
  setError,
} = integrationsSlice.actions

export default integrationsSlice.reducer

