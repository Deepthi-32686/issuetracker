import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import './App.css'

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
import { ReportsPage } from './pages/ReportsPage.jsx'
import { UserManagementPage } from './pages/UserManagementPage.jsx'
import { ProfilePage } from './pages/ProfilePage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: 12,
              background: '#111827',
              color: '#fff',
              boxShadow:
                'rgba(0,0,0,0.12) 0 12px 30px -12px, rgba(0,0,0,0.08) 0 6px 12px -6px',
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
            <Route path="reports" element={<ReportsPage />} />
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
