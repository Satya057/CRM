import { createSlice } from '@reduxjs/toolkit'
import { authenticateUser, registerUser, logout, getCurrentUser } from '../../utils/auth'
import { storage } from '../../utils/localStorage'

// Initialize default data
storage.initializeDefaultData()

const initialState = {
  user: getCurrentUser(),
  isAuthenticated: !!getCurrentUser(),
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = !!action.payload
    },
    clearError: (state) => {
      state.error = null
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
  },
  extraReducers: (builder) => {
    // Login
    builder.addCase('auth/login/pending', (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase('auth/login/fulfilled', (state, action) => {
      state.loading = false
      state.user = action.payload.user
      state.isAuthenticated = true
      state.error = null
    })
    builder.addCase('auth/login/rejected', (state, action) => {
      state.loading = false
      state.error = action.payload
      state.isAuthenticated = false
    })
    // Register
    builder.addCase('auth/register/pending', (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase('auth/register/fulfilled', (state, action) => {
      state.loading = false
      state.user = action.payload.user
      state.isAuthenticated = true
      state.error = null
    })
    builder.addCase('auth/register/rejected', (state, action) => {
      state.loading = false
      state.error = action.payload
      state.isAuthenticated = false
    })
    // Logout
    builder.addCase('auth/logout', (state) => {
      state.user = null
      state.isAuthenticated = false
      state.error = null
    })
  },
})

// Async thunks
export const login = (email, password) => async (dispatch) => {
  dispatch({ type: 'auth/login/pending' })
  try {
    const result = await authenticateUser(email, password)
    dispatch({ type: 'auth/login/fulfilled', payload: result })
    return result
  } catch (error) {
    dispatch({ type: 'auth/login/rejected', payload: error.message })
    throw error
  }
}

export const register = (userData) => async (dispatch) => {
  dispatch({ type: 'auth/register/pending' })
  try {
    const result = await registerUser(userData)
    dispatch({ type: 'auth/register/fulfilled', payload: result })
    return result
  } catch (error) {
    dispatch({ type: 'auth/register/rejected', payload: error.message })
    throw error
  }
}

export const logoutUser = () => (dispatch) => {
  logout()
  dispatch({ type: 'auth/logout' })
}

export const { setUser, clearError, setLoading } = authSlice.actions
export default authSlice.reducer

