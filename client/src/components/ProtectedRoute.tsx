import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { privacyApi } from '../lib/api';

interface Props {
  children: ReactNode;
  skipPrivacyNotice?: boolean;
}

/**
 * Wraps a route that requires authentication.
 * While auth state is loading (first page load, checking cookie),
 * shows nothing to avoid a flash of the login page.
 * Once resolved: redirects to /login if not authenticated.
 */
export function ProtectedRoute({ children, skipPrivacyNotice = false }: Props) {
  const { user, isLoading } = useAuth();
  const location = useLocation();
  const privacy = useQuery({
    queryKey: ['privacy', user?.id],
    queryFn: privacyApi.status,
    enabled: !!user && !skipPrivacyNotice,
    staleTime: 0,
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-dragon-500 border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    // Save the attempted URL so we can redirect back after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!skipPrivacyNotice) {
    if (privacy.isLoading) return <p className="p-6 text-gray-300">Bilgiler yükleniyor…</p>;
    if (privacy.isError || !privacy.data) {
      return <div className="p-6 text-gray-300">Gizlilik bilgileri yüklenemedi.{' '}
        <button className="underline" onClick={() => privacy.refetch()}>Tekrar dene</button></div>;
    }
    if (privacy.data.deletionRequestedAt || privacy.data.privacyNoticeVersion !== privacy.data.currentVersion) {
      return <Navigate to="/gizlilik-islemleri" state={{ from: location }} replace />;
    }
  }

  return <>{children}</>;
}
