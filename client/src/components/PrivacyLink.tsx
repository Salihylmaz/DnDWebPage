import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function PrivacyLink() {
  const { user } = useAuth();
  return (
    <>
      <Link to="/kvkk" className="text-dragon-400 underline underline-offset-4 hover:text-dragon-300">
        KVKK Aydınlatma Metni ve Gizlilik
      </Link>
      {user && <Link to="/gizlilik-islemleri" className="ml-4 text-dragon-400 underline">Hesap ve gizlilik işlemleri</Link>}
    </>
  );
}

export function PrivacyNotice() {
  return (
    <p className="mb-4 text-sm leading-relaxed text-gray-400">
      Veri sorumlusu Salih Yılmaz, hesap ve oyun oturumu verilerinizi üyelik ve hizmetin sunulması için işler.
      Google ile devam edersen Google hesap bilgilerin giriş için kullanılır. Ayrıntılar için{' '}
      <PrivacyLink /> metnini inceleyebilirsin.
    </p>
  );
}
