import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';

import { toast } from 'sonner';
import { Github, Mail } from 'lucide-react';
import styles from './LoginPage.module.css';

export default function LoginPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) navigate('/');
    };
    checkSession();

    const handleAuthMessage = (event: MessageEvent) => {
      if (event.data.type === 'summon-supabase-auth-popup-done' && event.data.ok) {
        navigate('/');
      }
    };

    window.addEventListener('message', handleAuthMessage);
    return () => window.removeEventListener('message', handleAuthMessage);
  }, [navigate]);

  const handleOAuthLogin = async (provider: 'github' | 'google') => {
    try {
      const siteUrl = window.location.origin;
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${siteUrl}/auth/callback`,
          skipBrowserRedirect: true,
        },
      });

      if (error) throw error;
      if (data?.url) {
        window.open(
          data.url,
          'supabase_oauth',
          'popup=yes,width=560,height=720,menubar=no,toolbar=no,scrollbars=yes,resizable=yes,status=no',
        );
      }
    } catch (error: any) {
      toast.error(error.message || 'Authentication failed');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Welcome Back</h1>
        <p>Sign in to manage your tasks</p>
        
        <div className={styles.buttons}>
          <button 
            onClick={() => handleOAuthLogin('github')}
            className={styles.oauthBtn}
          >
            <Github size={20} />
            Continue with GitHub
          </button>
          
          <div className={styles.divider}>
            <span>or</span>
          </div>

          <p className={styles.note}>
            <Mail size={16} />
            OAuth is the fastest way to start.
          </p>
        </div>
      </div>
    </div>
  );
}