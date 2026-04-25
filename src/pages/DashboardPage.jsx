import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../layouts/AppShell';
import { Loading } from '../components/States';
import Icon from '../components/Icon';
import { useAuth } from '../context/AuthContext';
import { useBooks } from '../hooks/useBooks';
import { GENRES } from '../utils/constants';

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { books, loading } = useBooks();

  const stats = useMemo(() => {
    const available = books.filter((b) => b.available).length;
    const borrowed = books.filter((b) => !b.available).length;
    const byGenre = GENRES
      .map((g) => ({ g, count: books.filter((b) => b.genre === g).length }))
      .filter((x) => x.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
    return { total: books.length, available, borrowed, genres: byGenre };
  }, [books]);

  const recent = books.slice(0, 5);
  const maxCount = Math.max(...stats.genres.map((x) => x.count), 1);

  return (
    <AppShell title="Dashboard">
      {loading ? <Loading /> : (
        <>
          <div style={{ marginBottom: 8, color: 'var(--text2)', fontSize: 14 }}>
            Welcome back, <strong>{user?.name}</strong>
          </div>

          {/* Stats */}
          <div className="stats-grid" style={{ marginBottom: 28 }}>
            {[
              { label: 'Total Books', val: stats.total, sub: 'In library' },
              { label: 'Available', val: stats.available, sub: 'Ready to borrow', color: 'var(--success)' },
              { label: 'Borrowed', val: stats.borrowed, sub: 'Currently out', color: 'var(--warn)' },
              { label: 'Genres', val: stats.genres.length, sub: 'Categories' },
            ].map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-label">{s.label}</div>
                <div className="stat-value" style={s.color ? { color: s.color } : {}}>{s.val}</div>
                <div className="stat-change">{s.sub}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
            {/* Chart */}
            <div className="card">
              <div style={{ fontWeight: 500, marginBottom: 16, fontSize: 15 }}>Books by Genre</div>
              <div className="chart-bar-wrap">
                {stats.genres.map(({ g, count }) => (
                  <div key={g} className="chart-bar-col">
                    <div className="chart-val">{count}</div>
                    <div className="chart-bar" style={{ height: `${(count / maxCount) * 90}px` }} />
                    <div className="chart-label">{g}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick actions */}
            <div className="card">
              <div style={{ fontWeight: 500, marginBottom: 14, fontSize: 15 }}>Quick Actions</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button className="btn btn-primary" onClick={() => navigate('/books/create')}>
                  <Icon n="plus" s={15} /> Add New Book
                </button>
                <button className="btn btn-secondary" onClick={() => navigate('/books')}>
                  <Icon n="book" s={15} /> Browse Library
                </button>
                <button className="btn btn-secondary" onClick={() => navigate('/profile')}>
                  <Icon n="user" s={15} /> Edit Profile
                </button>
                {user?.role === 'admin' && (
                  <button className="btn btn-secondary" onClick={() => navigate('/admin-panel')}>
                    <Icon n="shield" s={15} /> Admin Panel
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Recent table */}
          <div className="section-head">
            <div className="section-title" style={{ fontSize: 17 }}>Recent Additions</div>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/books')}>See all</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Title</th><th>Author</th><th>Genre</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {recent.map((b) => (
                  <tr key={b.id}>
                    <td style={{ fontWeight: 500 }}>{b.title}</td>
                    <td style={{ color: 'var(--text2)' }}>{b.author}</td>
                    <td><span className="book-genre-badge" style={{ fontSize: 12 }}>{b.genre}</span></td>
                    <td><span className={`badge badge-${b.available ? 'success' : 'warn'}`}>{b.available ? 'Available' : 'Borrowed'}</span></td>
                    <td>
                      <button className="btn btn-ghost btn-sm btn-icon" onClick={() => navigate(`/books/${b.id}`)}>
                        <Icon n="eye" s={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </AppShell>
  );
}
