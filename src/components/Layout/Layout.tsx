import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { LogOut, CheckCircle2, User } from 'lucide-react';
import styles from './Layout.module.css';

export default function Layout() {
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link to="/" className={styles.logo}>
            <CheckCircle2 className={styles.logoIcon} />
            <span>Tasks</span>
          </Link>

          <div className={styles.nav}>
            {user ? (
              <div className={styles.userInfo}>
                <span className={styles.userEmail}>
                  <User size={16} />
                  {user.email}
                </span>
                <button onClick={handleLogout} className={styles.logoutBtn}>
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link to="/login" className={styles.loginBtn}>Login</Link>
            )}
          </div>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}