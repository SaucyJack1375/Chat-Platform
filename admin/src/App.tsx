import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './auth/ProtectedRoute'
import { AdminLayout } from './components/AdminLayout'
import { ChatPage } from './pages/ChatPage'
import { LoginPage } from './pages/LoginPage'
import { UsersPage } from './pages/UsersPage'
import { ArchivePage } from './pages/ArchivePage'

export default function App() {
  return <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route element={<ProtectedRoute />}>
      <Route path="/dashboard-app.html" element={<ArchivePage />} />
      <Route element={<AdminLayout />}>
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="*" element={<Navigate to="/chat" replace />} />
      </Route>
    </Route>
  </Routes>
}
