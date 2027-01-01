import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import SessionPage from './pages/SessionPage';
import ItemsPage from './pages/ItemsPage';
import CharactersPage from './pages/CharactersPage';
import CharacterDetailPage from './pages/CharacterDetailPage';
import WorkspacePage from './pages/WorkspacePage';
import CombatPage from './pages/CombatPage';
import LogbookPage from './pages/LogbookPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import PrivacyPage from './pages/PrivacyPage';
import PrivacyLink from './components/PrivacyLink';
import HomePage from './pages/HomePage';
import PrivacyActionsPage from './pages/PrivacyActionsPage';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/kvkk" element={<PrivacyPage />} />
        <Route path="/gizlilik-islemleri" element={
          <ProtectedRoute skipPrivacyNotice><PrivacyActionsPage /></ProtectedRoute>
        } />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sessions/:sessionId"
          element={
            <ProtectedRoute>
              <SessionPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sessions/:sessionId/workspace"
          element={
            <ProtectedRoute>
              <WorkspacePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sessions/:sessionId/combat"
          element={
            <ProtectedRoute>
              <CombatPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sessions/:sessionId/logbook"
          element={
            <ProtectedRoute>
              <LogbookPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sessions/:sessionId/items"
          element={
            <ProtectedRoute>
              <ItemsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sessions/:sessionId/characters"
          element={
            <ProtectedRoute>
              <CharactersPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sessions/:sessionId/characters/:charId"
          element={
            <ProtectedRoute>
              <CharacterDetailPage />
            </ProtectedRoute>
          }
        />

        <Route path="/" element={<HomePage />} />

        {/* 404 fallback */}
        <Route
          path="*"
          element={
            <div className="flex min-h-screen flex-col items-center justify-center gap-3">
              <span className="text-6xl">🗺️</span>
              <h1 className="text-2xl font-bold text-white">404 — Sayfa bulunamadı</h1>
              <a href="/dashboard" className="btn-primary mt-2">Ana sayfaya dön</a>
            </div>
          }
        />
      </Routes>
      <footer className="px-4 py-4 text-center text-sm text-gray-400">
        <PrivacyLink />
      </footer>
    </AuthProvider>
  );
}
