/**
 * Authentication Utilities
 * Handles JWT-like tokens and password hashing simulation
 */

import { storage } from './localStorage'

// Simple JWT-like token generation (for frontend simulation)
export const generateToken = (userId, email, role) => {
  const payload = {
    userId,
    email,
    role,
    iat: Date.now(),
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  }
  return btoa(JSON.stringify(payload)) // Base64 encode
}

export const verifyToken = (token) => {
  try {
    const payload = JSON.parse(atob(token))
    if (payload.exp < Date.now()) {
      return null // Token expired
    }
    return payload
  } catch (error) {
    return null
  }
}

// Simple password hashing for demo (not secure, just for simulation)
const simpleHash = (password) => {
  let hash = 0
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32bit integer
  }
  return hash.toString()
}

export const hashPassword = async (password) => {
  // Simple hash for demo purposes
  return `hashed_${simpleHash(password)}`
}

export const comparePassword = async (password, hashedPassword) => {
  // Simple comparison for demo
  if (hashedPassword.startsWith('hashed_')) {
    return hashedPassword === `hashed_${simpleHash(password)}`
  }
  // For default users, check against password map
  return false
}

// For demo purposes, we'll use simple password comparison
// In production, this would be handled by backend
export const authenticateUser = async (email, password) => {
  const users = storage.getUsers()
  const user = users.find((u) => u.email === email)

  if (!user) {
    throw new Error('Invalid credentials')
  }

  // For demo: simple password check (in real app, use bcrypt)
  // Default passwords: admin123, manager123, sales123
  const passwordMap = {
    'admin@crm.com': 'admin123',
    'manager@crm.com': 'manager123',
    'sales@crm.com': 'sales123',
  }

  if (passwordMap[email] && password === passwordMap[email]) {
    const token = generateToken(user.id, user.email, user.role)
    storage.setAuthToken(token)
    storage.setCurrentUser(user)
    return { user, token }
  }

  // Try simple hash comparison if password is hashed
  try {
    const hashedInput = await hashPassword(password)
    if (user.password && (user.password === hashedInput || user.password === password)) {
      const token = generateToken(user.id, user.email, user.role)
      storage.setAuthToken(token)
      storage.setCurrentUser(user)
      return { user, token }
    }
  } catch (error) {
    // Ignore errors for demo
  }

  throw new Error('Invalid credentials')
}

export const registerUser = async (userData) => {
  const users = storage.getUsers()
  
  // Check if user already exists
  if (users.find((u) => u.email === userData.email)) {
    throw new Error('User with this email already exists')
  }

  // Hash password
  const hashedPassword = await hashPassword(userData.password)

  const newUser = {
    id: Date.now().toString(),
    ...userData,
    password: hashedPassword,
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  storage.setUsers(users)

  const token = generateToken(newUser.id, newUser.email, newUser.role)
  storage.setAuthToken(token)
  storage.setCurrentUser(newUser)

  return { user: newUser, token }
}

export const logout = () => {
  storage.clearAuth()
}

export const getCurrentUser = () => {
  const token = storage.getAuthToken()
  if (!token) return null

  const payload = verifyToken(token)
  if (!payload) {
    storage.clearAuth()
    return null
  }

  const user = storage.getCurrentUser()
  return user
}

export const isAuthenticated = () => {
  return !!getCurrentUser()
}

export const hasRole = (requiredRoles) => {
  const user = getCurrentUser()
  if (!user) return false
  
  if (Array.isArray(requiredRoles)) {
    return requiredRoles.includes(user.role)
  }
  return user.role === requiredRoles
}

