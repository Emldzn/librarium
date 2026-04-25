import { useState } from 'react';
import AppShell from '../layouts/AppShell';
import { useToast } from '../context/ToastContext';
import { ls } from '../utils/storage';
import { SEED_BOOKS } from '../utils/constants';

export default function SettingsPage() {
  const toast = useToast();
  const [theme, setTheme] = useState(() => ls.get('lib_theme', 'light'));
  const [notif, setNotif] = useState(() => ls.get('lib_notif', true));

  const applyTheme = (t) => {
    setTheme(t);
    ls.set('lib_theme', t);
    const root = document.documentElement;
    if (t === 'dark') {
      root.style.setProperty('--bg', '#1A1A1A');
      root.style.setProperty('--surface', '#242424');
      root.style.setProperty('--surface2', '#2E2E2E');
      root.style.setProperty('--border', '#3A3A3A');
      root.style.setProperty('--text', '#F0EDE6');
      root.style.setProperty('--text2', '#A09890');
      root.style.setProperty('--text3', '#666');
    } else {
      root.style.setProperty('--bg', '#F7F5F0');
      root.style.setProperty('--surface', '#FFFFFF');
      root.style.setProperty('--surface2', '#F0EDE6');
      root.style.setProperty('--border', '#E2DDD4');
      root.style.setProperty('--text', '#1A1714');
      root.style.setProperty('--text2', '#6B6560');
      root.style.setProperty('--text3', '#9B978F');
    }
    toast(`${t === 'dark' ? 'Dark' : 'Light'} theme applied`);
  };

  const toggleNotif = (v) => {
    setNotif(v);
    ls.set('lib_notif', v);
    toast(`Notifications ${v ? 'enabled' : 'disabled'}`);
  };

  const resetData = () => {
    ls.set('lib_books', SEED_BOOKS);
    toast('Data reset to defaults');
    window.location.reload();
  };

  return (
    <AppShell title="Settings">
      <div style={{ maxWidth: 560 }}>
        {/* Theme */}
        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 500, marginBottom: 16, fontSize: 16 }}>Appearance</div>
          <div style={{ marginBottom: 12, fontSize: 14, color: 'var(--text2)' }}>Theme</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => applyTheme('light')}>
              ☀️ Light
            </button>
            <button className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => applyTheme('dark')}>
              🌙 Dark
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 500, marginBottom: 16, fontSize: 16 }}>Notifications</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 14, color: 'var(--text2)' }}>In-app notifications</span>
            <button className={`btn btn-sm ${notif ? 'btn-primary' : 'btn-secondary'}`} onClick={() => toggleNotif(!notif)}>
              {notif ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        </div>

        {/* Data */}
        <div className="card">
          <div style={{ fontWeight: 500, marginBottom: 12, fontSize: 16 }}>Data</div>
          <p style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 12 }}>
            Reset all books back to the original seed data.
          </p>
          <button className="btn btn-secondary btn-sm" onClick={resetData}>
            Reset to default data
          </button>
        </div>
      </div>
    </AppShell>
  );
}
