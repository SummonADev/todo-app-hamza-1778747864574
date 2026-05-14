import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AuthOAuthComplete() {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const error = params.get('error');
    
    if (window.opener) {
      window.opener.postMessage(
        { type: 'summon-supabase-auth-popup-done', ok: !error },
        window.location.origin
      );
      window.focus();
      setTimeout(() => {
        window.close();
      }, 100);
    } else {
      navigate('/');
    }
  }, [navigate]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <p>Authentication complete. This window should close automatically.</p>
    </div>
  );
}