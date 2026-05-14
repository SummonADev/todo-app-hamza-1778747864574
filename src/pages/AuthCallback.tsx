import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';

export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleCallback = async () => {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('code');
      const error = params.get('error');
      const error_description = params.get('error_description');

      if (code) {
        await supabase.auth.exchangeCodeForSession(code);
        navigate('/auth/oauth-complete');
      } else if (error) {
        navigate(`/auth/oauth-complete?error=${error}&error_description=${error_description}`);
      } else {
        navigate('/');
      }
    };

    handleCallback();
  }, [navigate]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <p>Completing authentication...</p>
    </div>
  );
}