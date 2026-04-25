import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../layouts/AppShell';
import { Loading } from '../components/States';
import Icon from '../components/Icon';
import { api } from '../services/api';

export default function AdminPanelPage() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getUsers(), api.getBooks()]).then(([u, b]) => {
      setUsers(u); setBooks(b); setLoading(false);
    });
  }, []);

  const stats = [
    { label: 'Total Books', val: books.length, icon: '📚' },
    { label: 'Available', val: books.filter((b) => b.available).length, icon: '✅' },
    { label: 'Users', val: users.length, icon: '👥' },
    { label: 'Admins', val: users.filter((u) => u.role === 'admin').length, icon: '🛡️' },
  ];

  return (
    <AppShell title="Admin Panel">
      {loading ? <Loading /> : (
        <>
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <Icon n="shield" s={20} />
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>
                Admin Control Panel
              </span>
            </div>
            <p style={{ color: 'var(--text2)', fontSize: 14 }}>Manage library resources and users</p>
          </div>

          <div className="stats-grid" style={{ marginBottom: 28 }}>
            {stats.map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.icon} {s.val}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {/* Users table */}
            <div>
              <div className="section-head">
                <div className="section-title" style={{ fontSize: 16 }}>User Management</div>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Name</th><th>Role</th><th>Joined</th></tr></thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td>
                          <div style={{ fontWeight: 500 }}>{u.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text3)' }}>{u.email}</div>
                        </td>
                        <td><span className={`role-chip role-${u.role}`}>{u.role}</span></td>
                        <td style={{ fontSize: 13, color: 'var(--text2)' }}>{u.joined}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Books */}
            <div>
              <div className="section-head">
                <div className="section-title" style={{ fontSize: 16 }}>Recent Books</div>
                <button className="btn btn-primary btn-sm" onClick={() => navigate('/books/create')}>
                  <Icon n="plus" s={13} /> Add
                </button>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Title</th><th>Status</th></tr></thead>
                  <tbody>
                    {books.slice(0, 8).map((b) => (
                      <tr key={b.id}>
                        <td>
                          <div style={{ fontWeight: 500, fontSize: 13 }}>{b.title}</div>
                          <div style={{ fontSize: 11, color: 'var(--text3)' }}>{b.author}</div>
                        </td>
                        <td>
                          <span className={`badge badge-${b.available ? 'success' : 'warn'}`} style={{ fontSize: 11 }}>
                            {b.available ? 'In' : 'Out'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </AppShell>
  );
}
