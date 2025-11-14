import { createSlice } from '@reduxjs/toolkit'
import { storage } from '../../utils/localStorage'

const initialState = {
  activities: storage.getActivities(),
  loading: false,
  error: null,
}

const activitiesSlice = createSlice({
  name: 'activities',
  initialState,
  reducers: {
    setActivities: (state, action) => {
      state.activities = action.payload
      storage.setActivities(action.payload)
    },
    addActivity: (state, action) => {
      const newActivity = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      }
      state.activities.push(newActivity)
      storage.setActivities(state.activities)
    },
    updateActivity: (state, action) => {
      const { id, updates } = action.payload
      const activityIndex = state.activities.findIndex((act) => act.id === id)
      if (activityIndex !== -1) {
        state.activities[activityIndex] = {
          ...state.activities[activityIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        }
        storage.setActivities(state.activities)
      }
    },
    deleteActivity: (state, action) => {
      state.activities = state.activities.filter((act) => act.id !== action.payload)
      storage.setActivities(state.activities)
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
  setActivities,
  addActivity,
  updateActivity,
  deleteActivity,
  setLoading,
  setError,
} = activitiesSlice.actions

export default activitiesSlice.reducer

