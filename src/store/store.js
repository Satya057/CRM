import { configureStore } from '@reduxjs/toolkit'
import authSlice from './slices/authSlice'
import leadsSlice from './slices/leadsSlice'
import activitiesSlice from './slices/activitiesSlice'
import notificationsSlice from './slices/notificationsSlice'
import integrationsSlice from './slices/integrationsSlice'

export const store = configureStore({
  reducer: {
    auth: authSlice,
    leads: leadsSlice,
    activities: activitiesSlice,
    notifications: notificationsSlice,
    integrations: integrationsSlice,
  },
})

