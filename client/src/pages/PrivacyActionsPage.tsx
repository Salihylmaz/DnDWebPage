import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { privacyApi } from '../lib/api';
import { PrivacyContent } from './PrivacyPage';

export default function PrivacyActionsPage() {
  const { user, logout } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  const key = ['privacy', user?.id];
  const status = useQuery({ queryKey: key, queryFn: privacyApi.status, retry: false });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  function resume() {
    const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;
    navigate(from?.startsWith('/') && !from.startsWith('//') && from !== '/gizlilik-islemleri'
      ? from : '/dashboard', { replace: true });
  }

  async function perform(action: 'acknowledge' | 'request' | 'cancel') {
    if (!status.data) return;
    if (action === 'request' && !window.confirm(
      'Hesap silme başvurusu oluşturulsun mu? Başvuru incelenene kadar oyun hizmetine erişiminiz durur. Başvuruyu sonuçlanmadan iptal edebilirsiniz.'
    )) return;
    setBusy(true);
    setError('');
    try {
      const updated = action === 'acknowledge'
        ? await privacyApi.acknowledge(status.data.currentVersion)
        : action === 'request' ? await privacyApi.requestDeletion() : await privacyApi.cancelDeletion();
      queryClient.setQueryData(key, updated);
      if (action === 'acknowledge') resume();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'İşlem tamamlanamadı.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 text-gray-300">
      <h1 className="text-2xl font-bold text-white">Hesap ve gizlilik işlemleri</h1>
      {status.isLoading && <p className="mt-4">Bilgiler yükleniyor…</p>}
      {status.isError && <p className="mt-4">Bilgiler yüklenemedi.{' '}
        <button className="underline" onClick={() => status.refetch()}>Tekrar dene</button></p>}
      {status.data && (status.data.deletionRequestedAt ? (
        <section className="card mt-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Silme başvurusu alındı</h2>
          <p>Başvurunuz veri sorumlusu tarafından incelenecektir. Yasal saklama yükümlülükleri ve ortak oturum verileri değerlendirilerek en geç 30 gün içinde yanıtlanır.</p>
          <button disabled={busy} className="btn-secondary" onClick={() => perform('cancel')}>Başvuruyu iptal et</button>
        </section>
      ) : (
        <>
          <p className="mt-3">Aşağıdaki aydınlatma metnini inceleyebilirsiniz. Bilgilendirme kaydı açık rıza anlamına gelmez.</p>
          <PrivacyContent />
          <section className="card mt-6 space-y-4">
            {status.data.privacyNoticeVersion !== status.data.currentVersion ? (
              <button disabled={busy} className="btn-primary" onClick={() => perform('acknowledge')}>
                Aydınlatma metnini okudum
              </button>
            ) : <button className="btn-primary" onClick={resume}>Devam et</button>}
            <p className="text-sm">Hesabınızı kapatmak isterseniz silme başvurusu oluşturabilirsiniz.</p>
            <button disabled={busy} className="btn-secondary" onClick={() => perform('request')}>Hesap silme başvurusu yap</button>
          </section>
        </>
      ))}
      {error && <p role="alert" className="mt-3 text-red-400">{error}</p>}
      <div className="mt-5 flex gap-4 text-sm">
        <Link className="underline" to="/kvkk">Aydınlatma metni</Link>
        <button className="underline" onClick={() => logout()}>Çıkış yap</button>
      </div>
    </main>
  );
}
