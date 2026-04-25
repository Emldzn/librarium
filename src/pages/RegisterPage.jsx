import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ErrorMsg } from '../components/States';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name required';
    if (!form.email) e.email = 'Email required';
    if (!form.password || form.password.length < 6) e.password = 'Min 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const submit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true); setErrors({});
    try {
      await register({ name: form.name, email: form.email, password: form.password });
      toast('Account created!');
      navigate('/dashboard');
    } catch (err) {
      setErrors({ general: err.message });
      setLoading(false);
    }
  };

  const Field = ({ k, label, type = 'text', ph = '' }) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <input type={type} className={`form-input${errors[k] ? ' error' : ''}`}
        value={form[k]} onChange={(e) => set(k, e.target.value)} placeholder={ph} />
      {errors[k] && <div className="form-error">{errors[k]}</div>}
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: 20 }}>
      <div className="auth-card">
        <div className="auth-logo">Librarium</div>
        <div className="auth-sub">Create your account</div>

        {errors.general && <ErrorMsg msg={errors.general} />}

        <div style={{ marginTop: errors.general ? 16 : 0 }}>
          <Field k="name" label="Full Name" ph="Jane Smith" />
          <Field k="email" label="Email" type="email" ph="you@example.com" />
          <Field k="password" label="Password" type="password" ph="Min 6 characters" />
          <Field k="confirm" label="Confirm Password" type="password" ph="Repeat password" />
          <button className="btn btn-primary btn-full" onClick={submit} disabled={loading}>
            {loading ? 'Creating…' : 'Create Account'}
          </button>
        </div>

        <div className="auth-switch">
          Already have an account? <span onClick={() => navigate('/login')}>Sign in</span>
        </div>
      </div>
    </div>
  );
}
