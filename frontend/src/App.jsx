import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { AppProvider } from './context/AppContext'
import Shell from './components/layout/Shell'
import Dashboard from './pages/Dashboard'
import ViewMasters from './pages/ViewMasters'
import AddMaster from './pages/AddMaster'
import ViewApplications from './pages/ViewApplications'
import CreateApplication from './pages/CreateApplication'
import Sanction from './pages/Sanction'
import Disbursement from './pages/Disbursement'
import Analytics from './pages/Analytics'
import Reports from './pages/Reports'

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Shell />}>
              <Route index element={<Dashboard />} />
              <Route path="masters" element={<ViewMasters />} />
              <Route path="masters/new" element={<AddMaster />} />
              <Route path="applications" element={<ViewApplications />} />
              <Route path="applications/new" element={<CreateApplication />} />
              <Route path="applications/approved" element={<ViewApplications />} />
              <Route path="sanction" element={<Sanction />} />
              <Route path="disbursement" element={<Disbursement />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="reports" element={<Reports />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  )
}
