import React, { createContext, useContext, useState, useCallback } from 'react'

export const AuthContext = createContext(null)

const TOKEN_KEY = 'ls_token'
const USER_KEY = 'ls_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(USER_KEY)
      return stored ? JSON.parse(stored) : { name: 'Admin', role: 'admin', email: 'admin@lendsphere.in' }
    } catch {
      return { name: 'Admin', role: 'admin', email: 'admin@lendsphere.in' }
    }
  })

  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))

  const login = useCallback((userData, authToken) => {
    setUser(userData)
    setToken(authToken)
    localStorage.setItem(USER_KEY, JSON.stringify(userData))
    localStorage.setItem(TOKEN_KEY, authToken)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem(USER_KEY)
    localStorage.removeItem(TOKEN_KEY)
  }, [])

  const isAuthenticated = !!user

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
