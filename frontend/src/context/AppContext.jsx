import React, { createContext, useContext, useState, useCallback } from 'react'

export const AppContext = createContext(null)

let notifId = 0

export function AppProvider({ children }) {
  const [notifications, setNotifications] = useState([])

  const addNotification = useCallback(({ type = 'info', message, duration = 4000 }) => {
    const id = ++notifId
    setNotifications((n) => [...n, { id, type, message }])
    if (duration > 0) {
      setTimeout(() => removeNotification(id), duration)
    }
    return id
  }, [])

  const removeNotification = useCallback((id) => {
    setNotifications((n) => n.filter((notif) => notif.id !== id))
  }, [])

  const notify = {
    success: (msg) => addNotification({ type: 'success', message: msg }),
    error: (msg) => addNotification({ type: 'error', message: msg }),
    info: (msg) => addNotification({ type: 'info', message: msg }),
    warning: (msg) => addNotification({ type: 'warning', message: msg }),
  }

  return (
    <AppContext.Provider value={{ notifications, addNotification, removeNotification, notify }}>
      {children}

      {/* Notification Toast Container */}
      {notifications.length > 0 && (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`flex items-start gap-3 px-4 py-3 rounded-r shadow-lg border text-sm max-w-sm ${
                n.type === 'success'
                  ? 'bg-gbg border-green text-gtx'
                  : n.type === 'error'
                  ? 'bg-rbg border-red text-rtx'
                  : n.type === 'warning'
                  ? 'bg-abg border-amber text-atx'
                  : 'bg-bbg border-blue text-btx'
              }`}
            >
              <span className="flex-1">{n.message}</span>
              <button
                onClick={() => removeNotification(n.id)}
                className="opacity-60 hover:opacity-100 text-xs leading-none mt-0.5"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
