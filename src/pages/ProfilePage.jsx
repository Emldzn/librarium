import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../layouts/AppShell';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ls } from '../utils/storage';
import Icon from '../components/Icon';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const save = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name required';
    if (!form.email) e.email = 'Email required';
    if (Object.keys(e).length) { setErrors(e); return; }

    const users = ls.get('lib_users', []);
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx >= 0) {
      users[idx] = { ...users[idx], ...form };
      ls.set('lib_users', users);
      ls.set('lib_auth', { ...user, ...form });
    }
    toast('Profile saved!');
    setSaved(true);
    setErrors({});
  };

  if (!user) return null;

  return (
    <AppShell title="Profile">
      <div style={{ maxWidth: 600 }}>
        {/* Header */}
        <div className="profile-header">
          <div className="profile-avatar">{user.name[0]}</div>
          <div className="profile-info">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <span className={`role-chip role-${user.role}`} style={{ marginTop: 4, display: 'inline-block' }}>
              {user.role}
            </span>
          </div>
        </div>

        {/* Edit form */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 500, marginBottom: 16, fontSize: 16 }}>Edit Profile</div>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className={`form-input${errors.name ? ' error' : ''}`}
              value={form.name} onChange={(e) => set('name', e.target.value)} />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className={`form-input${errors.email ? ' error' : ''}`}
              value={form.email} onChange={(e) => set('email', e.target.value)} />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>
          <button className="btn btn-primary" onClick={save}>Save Changes</button>
          {saved && <span style={{ marginLeft: 12, fontSize: 13, color: 'var(--success)' }}>✓ Saved</span>}
        </div>

        {/* Account details */}
        <div className="card">
          <div style={{ fontWeight: 500, marginBottom: 14, fontSize: 16 }}>Account Details</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '10px 16px', fontSize: 14 }}>
            <span style={{ color: 'var(--text3)' }}>Joined</span>
            <span>{user.joined || '—'}</span>
            <span style={{ color: 'var(--text3)' }}>Role</span>
            <span style={{ textTransform: 'capitalize' }}>{user.role}</span>
            <span style={{ color: 'var(--text3)' }}>Books Added</span>
            <span>{user.booksAdded || 0}</span>
          </div>
          <div style={{ borderTop: '1px solid var(--border)', marginTop: 16, paddingTop: 14 }}>
            <button
              className="btn btn-secondary btn-sm"
              style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}
              onClick={() => { logout(); navigate('/login'); }}
            >
              <Icon n="logout" s={14} /> Sign Out
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
