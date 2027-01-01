import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import PrivacyLink from '../components/PrivacyLink';

export default function HomePage() {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <span className="text-5xl" aria-hidden="true">⚔️</span>
      <h1 className="mt-4 text-3xl font-bold text-white">DnD Session Manager</h1>
      <p className="mx-auto mt-4 max-w-lg text-gray-300">
        Dungeons &amp; Dragons grupları için oturumları, karakterleri, eşyaları ve oyun
        notlarını bir arada yönetin. Grubunuzu davet edin ve maceralarınızı takip edin.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link className="btn-primary" to="/login">Giriş Yap</Link>
        <Link className="btn-secondary" to="/register">Hesap Oluştur</Link>
      </div>
      <p className="mt-6 text-sm"><PrivacyLink /></p>
    </main>
  );
}
