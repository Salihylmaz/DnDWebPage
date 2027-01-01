import { useEffect, useRef, useState } from 'react';

let initializedClientId: string | undefined;
let activeCredentialHandler: ((credential: string) => void) | undefined;

function initializeGoogleButton(clientId: string, element: HTMLElement): boolean {
  const google = window.google;
  if (!google) return false;

  if (initializedClientId !== clientId) {
    google.accounts.id.initialize({
      client_id: clientId,
      callback: (response) => activeCredentialHandler?.(response.credential),
    });
    initializedClientId = clientId;
  }
  google.accounts.id.renderButton(element, {
    theme: 'outline',
    size: 'large',
    text: 'continue_with',
    shape: 'rectangular',
    width: Math.min(360, Math.max(240, element.clientWidth)),
    locale: 'tr',
  });
  return true;
}

export function GoogleSignInButton({
  onCredential,
  disabled = false,
}: {
  onCredential: (credential: string) => void;
  disabled?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const callbackRef = useRef(onCredential);
  const [status, setStatus] = useState('');
  const [requested, setRequested] = useState(false);
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  useEffect(() => {
    callbackRef.current = onCredential;
    activeCredentialHandler = (credential) => callbackRef.current(credential);
  }, [onCredential]);

  useEffect(() => {
    if (!clientId || !requested || !containerRef.current) return;
    const container = containerRef.current;
    let script = document.getElementById('google-identity-services') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'google-identity-services';
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
    }
    const render = () => {
      if (!containerRef.current) return;
      if (!initializeGoogleButton(clientId, container)) {
        setStatus('Google giriş bileşeni yüklenemedi. Sayfayı yenileyin.');
      } else {
        setStatus('');
      }
    };

    const failed = () => setStatus('Google giriş bileşeni yüklenemedi. Sayfayı yenileyin.');
    if (window.google) render();
    else {
      script.addEventListener('load', render, { once: true });
      script.addEventListener('error', failed, { once: true });
      if (!script.isConnected) document.head.appendChild(script);
    }
    return () => {
      script?.removeEventListener('load', render);
      script?.removeEventListener('error', failed);
      container.replaceChildren();
    };
  }, [clientId, requested]);

  if (!clientId) return null;
  return (
    <div className={disabled ? 'pointer-events-none opacity-60' : ''}>
      {!requested && <button type="button" className="btn-secondary w-full" disabled={disabled}
        onClick={() => setRequested(true)}>Google ile devam et</button>}
      <div ref={containerRef} className="flex min-h-10 justify-center" aria-label="Google ile devam et" />
      {status && <p className="mt-2 text-center text-xs text-amber-300" role="status">{status}</p>}
    </div>
  );
}
