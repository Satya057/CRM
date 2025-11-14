import { createSlice } from '@reduxjs/toolkit'
import { storage } from '../../utils/localStorage'

const initialState = {
  notifications: storage.getNotifications(),
  unreadCount: storage.getNotifications().filter((n) => !n.read).length,
}

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    setNotifications: (state, action) => {
      state.notifications = action.payload
      state.unreadCount = action.payload.filter((n) => !n.read).length
      storage.setNotifications(action.payload)
    },
    addNotification: (state, action) => {
      const newNotification = {
        ...action.payload,
        id: Date.now().toString(),
        read: false,
        createdAt: new Date().toISOString(),
      }
      state.notifications.unshift(newNotification)
      state.unreadCount = state.notifications.filter((n) => !n.read).length
      storage.setNotifications(state.notifications)
    },
    markAsRead: (state, action) => {
      const notification = state.notifications.find((n) => n.id === action.payload)
      if (notification) {
        notification.read = true
        state.unreadCount = state.notifications.filter((n) => !n.read).length
        storage.setNotifications(state.notifications)
      }
    },
    markAllAsRead: (state) => {
      state.notifications.forEach((n) => (n.read = true))
      state.unreadCount = 0
      storage.setNotifications(state.notifications)
    },
    deleteNotification: (state, action) => {
      state.notifications = state.notifications.filter((n) => n.id !== action.payload)
      state.unreadCount = state.notifications.filter((n) => !n.read).length
      storage.setNotifications(state.notifications)
    },
    clearAll: (state) => {
      state.notifications = []
      state.unreadCount = 0
      storage.setNotifications([])
    },
  },
})

export const {
  setNotifications,
  addNotification,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  clearAll,
} = notificationsSlice.actions

export default notificationsSlice.reducer

