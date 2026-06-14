import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import { AuthProvider } from './auth/AuthProvider.jsx'
import { RequireAuth } from './auth/RequireAuth.jsx'
import { RequireRole } from './auth/RequireRole.jsx'

import { PublicLayout } from './layouts/PublicLayout.jsx'
import { AppLayout } from './layouts/AppLayout.jsx'

import { LandingPage } from './pages/LandingPage.jsx'
import { LoginPage } from './pages/LoginPage.jsx'
import { SignupPage } from './pages/SignupPage.jsx'
import { DashboardPage } from './pages/DashboardPage.jsx'
import { IssuesListPage } from './pages/IssuesListPage.jsx'
import { CreateIssuePage } from './pages/CreateIssuePage.jsx'
import { IssueDetailsPage } from './pages/IssueDetailsPage.jsx'
import { EditIssuePage } from './pages/EditIssuePage.jsx'
import { UserManagementPage } from './pages/UserManagementPage.jsx'
import { ProfilePage } from './pages/ProfilePage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'

function App() {
  useEffect(() => {
    const SEED_VERSION_KEY = 'issueflow.seed.version'
    const TARGET_VERSION = 'v2'
    if (localStorage.getItem(SEED_VERSION_KEY) !== TARGET_VERSION) {
      localStorage.clear()
      localStorage.setItem(SEED_VERSION_KEY, TARGET_VERSION)
      window.location.reload()
    }
  }, [])

  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: 12,
              background: '#1e1b4b',
              color: '#fff',
              boxShadow:
                'rgba(109, 40, 217, 0.2) 0 12px 30px -8px, rgba(109, 40, 217, 0.1) 0 4px 12px -4px',
            },
          }}
        />

        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          </Route>

          <Route
            path="/app"
            element={
              <RequireAuth>
                <AppLayout />
              </RequireAuth>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="issues" element={<IssuesListPage />} />
            <Route path="issues/new" element={<CreateIssuePage />} />
            <Route path="issues/:issueId" element={<IssueDetailsPage />} />
            <Route path="issues/:issueId/edit" element={<EditIssuePage />} />
            <Route
              path="users"
              element={
                <RequireRole role="ADMIN">
                  <UserManagementPage />
                </RequireRole>
              }
            />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
