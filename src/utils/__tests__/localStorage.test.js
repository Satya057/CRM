/**
 * Unit Tests for LocalStorage Service
 * Using Jest testing framework
 */

import { storage, STORAGE_KEYS } from '../localStorage'

// Mock localStorage
const localStorageMock = (() => {
  let store = {}
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => {
      store[key] = value.toString()
    },
    removeItem: (key) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    },
  }
})()

global.localStorage = localStorageMock

describe('LocalStorage Service', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('Generic Methods', () => {
    test('should set and get a value', () => {
      const testData = { name: 'Test', value: 123 }
      storage.set('test_key', testData)
      const result = storage.get('test_key')
      expect(result).toEqual(testData)
    })

    test('should return null for non-existent key', () => {
      const result = storage.get('non_existent_key')
      expect(result).toBeNull()
    })

    test('should remove a key', () => {
      storage.set('test_key', { data: 'test' })
      storage.remove('test_key')
      const result = storage.get('test_key')
      expect(result).toBeNull()
    })

    test('should clear all data', () => {
      storage.set('key1', { data: 'test1' })
      storage.set('key2', { data: 'test2' })
      storage.clear()
      expect(storage.get('key1')).toBeNull()
      expect(storage.get('key2')).toBeNull()
    })
  })

  describe('Users Management', () => {
    test('should get empty array when no users exist', () => {
      const users = storage.getUsers()
      expect(users).toEqual([])
    })

    test('should set and get users', () => {
      const testUsers = [
        { id: '1', name: 'User 1', email: 'user1@test.com' },
        { id: '2', name: 'User 2', email: 'user2@test.com' },
      ]
      storage.setUsers(testUsers)
      const users = storage.getUsers()
      expect(users).toEqual(testUsers)
    })
  })

  describe('Leads Management', () => {
    test('should get empty array when no leads exist', () => {
      const leads = storage.getLeads()
      expect(leads).toEqual([])
    })

    test('should set and get leads', () => {
      const testLeads = [
        { id: '1', name: 'Lead 1', email: 'lead1@test.com' },
        { id: '2', name: 'Lead 2', email: 'lead2@test.com' },
      ]
      storage.setLeads(testLeads)
      const leads = storage.getLeads()
      expect(leads).toEqual(testLeads)
    })
  })

  describe('Activities Management', () => {
    test('should get empty array when no activities exist', () => {
      const activities = storage.getActivities()
      expect(activities).toEqual([])
    })

    test('should set and get activities', () => {
      const testActivities = [
        { id: '1', leadId: 'lead1', type: 'note', description: 'Test note' },
      ]
      storage.setActivities(testActivities)
      const activities = storage.getActivities()
      expect(activities).toEqual(testActivities)
    })
  })

  describe('Notifications Management', () => {
    test('should get empty array when no notifications exist', () => {
      const notifications = storage.getNotifications()
      expect(notifications).toEqual([])
    })

    test('should set and get notifications', () => {
      const testNotifications = [
        { id: '1', title: 'Test', message: 'Test message', read: false },
      ]
      storage.setNotifications(testNotifications)
      const notifications = storage.getNotifications()
      expect(notifications).toEqual(testNotifications)
    })
  })

  describe('Authentication', () => {
    test('should get and set current user', () => {
      const testUser = { id: '1', name: 'Test User', email: 'test@test.com' }
      storage.setCurrentUser(testUser)
      const user = storage.getCurrentUser()
      expect(user).toEqual(testUser)
    })

    test('should get and set auth token', () => {
      const testToken = 'test_token_123'
      storage.setAuthToken(testToken)
      const token = storage.getAuthToken()
      expect(token).toBe(testToken)
    })

    test('should clear auth data', () => {
      storage.setCurrentUser({ id: '1', name: 'Test' })
      storage.setAuthToken('test_token')
      storage.clearAuth()
      expect(storage.getCurrentUser()).toBeNull()
      expect(storage.getAuthToken()).toBeNull()
    })
  })

  describe('Error Handling', () => {
    test('should handle invalid JSON gracefully', () => {
      // Simulate corrupted data
      localStorage.setItem(STORAGE_KEYS.LEADS, 'invalid json{')
      const leads = storage.getLeads()
      expect(leads).toEqual([]) // Should return empty array on error
    })
  })
})

