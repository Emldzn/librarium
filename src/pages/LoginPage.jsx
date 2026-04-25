import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ErrorMsg } from '../components/States';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email required';
    if (!form.password) e.password = 'Password required';
    return e;
  };

  const submit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true); setErrors({});
    try {
      await login(form.email, form.password);
      toast('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      setErrors({ general: err.message });
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: 20 }}>
      <div className="auth-card">
        <div className="auth-logo">Librarium</div>
        <div className="auth-sub">Sign in to your account</div>

        {errors.general && <ErrorMsg msg={errors.general} />}

        <div style={{ marginTop: errors.general ? 16 : 0 }}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className={`form-input${errors.email ? ' error' : ''}`}
              value={form.email} onChange={(e) => set('email', e.target.value)}
              placeholder="you@example.com" />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" className={`form-input${errors.password ? ' error' : ''}`}
              value={form.password} onChange={(e) => set('password', e.target.value)}
              placeholder="••••••••" onKeyDown={(e) => e.key === 'Enter' && submit()} />
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>
          <button className="btn btn-primary btn-full" onClick={submit} disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </div>

        <div style={{ marginTop: 14, padding: 12, background: 'var(--surface2)', borderRadius: 'var(--radius)', fontSize: 13, color: 'var(--text2)' }}>
          <strong>Demo accounts:</strong><br />
          Admin: alice@librarium.com / admin123<br />
          User: bob@librarium.com / user123
        </div>

        <div className="auth-switch">
          No account? <span onClick={() => navigate('/register')}>Register here</span>
        </div>
      </div>
    </div>
  );
}
