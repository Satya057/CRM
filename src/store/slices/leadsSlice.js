import { createSlice } from '@reduxjs/toolkit'
import { storage } from '../../utils/localStorage'
import { format } from 'date-fns'

const initialState = {
  leads: storage.getLeads(),
  selectedLead: null,
  loading: false,
  error: null,
  filters: {
    status: 'all',
    assignedTo: 'all',
    search: '',
  },
}

const leadsSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {
    setLeads: (state, action) => {
      state.leads = action.payload
      storage.setLeads(action.payload)
    },
    addLead: (state, action) => {
      const newLead = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        history: [],
      }
      state.leads.push(newLead)
      storage.setLeads(state.leads)
    },
    updateLead: (state, action) => {
      const { id, updates } = action.payload
      const leadIndex = state.leads.findIndex((lead) => lead.id === id)
      if (leadIndex !== -1) {
        const oldLead = { ...state.leads[leadIndex] }
        state.leads[leadIndex] = {
          ...state.leads[leadIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        }
        
        // Track history
        if (!state.leads[leadIndex].history) {
          state.leads[leadIndex].history = []
        }
        
        // Add history entry for significant changes
        if (updates.status && updates.status !== oldLead.status) {
          state.leads[leadIndex].history.push({
            type: 'status_change',
            oldValue: oldLead.status,
            newValue: updates.status,
            changedBy: updates.changedBy || 'system',
            changedAt: new Date().toISOString(),
          })
        }
        
        if (updates.assignedTo && updates.assignedTo !== oldLead.assignedTo) {
          state.leads[leadIndex].history.push({
            type: 'assignment_change',
            oldValue: oldLead.assignedTo,
            newValue: updates.assignedTo,
            changedBy: updates.changedBy || 'system',
            changedAt: new Date().toISOString(),
          })
        }
        
        storage.setLeads(state.leads)
        
        if (state.selectedLead?.id === id) {
          state.selectedLead = state.leads[leadIndex]
        }
      }
    },
    deleteLead: (state, action) => {
      state.leads = state.leads.filter((lead) => lead.id !== action.payload)
      storage.setLeads(state.leads)
      if (state.selectedLead?.id === action.payload) {
        state.selectedLead = null
      }
    },
    setSelectedLead: (state, action) => {
      state.selectedLead = action.payload
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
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
  setLeads,
  addLead,
  updateLead,
  deleteLead,
  setSelectedLead,
  setFilters,
  setLoading,
  setError,
} = leadsSlice.actions

export default leadsSlice.reducer

