/**
 * Local Storage Service
 * Handles all localStorage operations with error handling
 */

const STORAGE_KEYS = {
  USERS: 'crm_users',
  LEADS: 'crm_leads',
  ACTIVITIES: 'crm_activities',
  NOTIFICATIONS: 'crm_notifications',
  INTEGRATIONS: 'crm_integrations',
  CURRENT_USER: 'crm_current_user',
  AUTH_TOKEN: 'crm_auth_token',
}

class LocalStorageService {
  // Generic methods
  get(key) {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error(`Error reading from localStorage key ${key}:`, error)
      return null
    }
  }

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`Error writing to localStorage key ${key}:`, error)
      return false
    }
  }

  remove(key) {
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.error(`Error removing localStorage key ${key}:`, error)
      return false
    }
  }

  clear() {
    try {
      localStorage.clear()
      return true
    } catch (error) {
      console.error('Error clearing localStorage:', error)
      return false
    }
  }

  // Users
  getUsers() {
    return this.get(STORAGE_KEYS.USERS) || []
  }

  setUsers(users) {
    return this.set(STORAGE_KEYS.USERS, users)
  }

  // Leads
  getLeads() {
    return this.get(STORAGE_KEYS.LEADS) || []
  }

  setLeads(leads) {
    return this.set(STORAGE_KEYS.LEADS, leads)
  }

  // Activities
  getActivities() {
    return this.get(STORAGE_KEYS.ACTIVITIES) || []
  }

  setActivities(activities) {
    return this.set(STORAGE_KEYS.ACTIVITIES, activities)
  }

  // Notifications
  getNotifications() {
    return this.get(STORAGE_KEYS.NOTIFICATIONS) || []
  }

  setNotifications(notifications) {
    return this.set(STORAGE_KEYS.NOTIFICATIONS, notifications)
  }

  // Integrations
  getIntegrations() {
    return this.get(STORAGE_KEYS.INTEGRATIONS) || []
  }

  setIntegrations(integrations) {
    return this.set(STORAGE_KEYS.INTEGRATIONS, integrations)
  }

  // Auth
  getCurrentUser() {
    return this.get(STORAGE_KEYS.CURRENT_USER)
  }

  setCurrentUser(user) {
    return this.set(STORAGE_KEYS.CURRENT_USER, user)
  }

  getAuthToken() {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN)
  }

  setAuthToken(token) {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token)
  }

  clearAuth() {
    this.remove(STORAGE_KEYS.CURRENT_USER)
    this.remove(STORAGE_KEYS.AUTH_TOKEN)
  }

  // Initialize default data
  initializeDefaultData() {
    // Initialize users if empty
    if (!this.getUsers().length) {
      const defaultUsers = [
        {
          id: '1',
          name: 'Admin User',
          email: 'admin@crm.com',
          password: '$2a$10$rOzJqJqJqJqJqJqJqJqJqO', // password: admin123
          role: 'admin',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Manager User',
          email: 'manager@crm.com',
          password: '$2a$10$rOzJqJqJqJqJqJqJqJqJqO', // password: manager123
          role: 'manager',
          createdAt: new Date().toISOString(),
        },
        {
          id: '3',
          name: 'Sales Executive',
          email: 'sales@crm.com',
          password: '$2a$10$rOzJqJqJqJqJqJqJqJqJqO', // password: sales123
          role: 'sales_executive',
          createdAt: new Date().toISOString(),
        },
      ]
      this.setUsers(defaultUsers)
    }
  }
}

export const storage = new LocalStorageService()
export { STORAGE_KEYS }

