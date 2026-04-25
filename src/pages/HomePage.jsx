import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../layouts/AppShell';
import { Loading } from '../components/States';
import Icon from '../components/Icon';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { GENRE_EMOJIS } from '../utils/constants';

export default function HomePage() {
  const { navigate } = { navigate: useNavigate() };
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBooks().then((b) => { setBooks(b.slice(0, 6)); setLoading(false); });
  }, []);

  return (
    <AppShell title="Home">
      <div style={{ maxWidth: 900 }}>
        {/* Hero */}
        <div style={{ marginBottom: 32, padding: 32, background: 'linear-gradient(135deg,var(--accent-light),var(--surface2))', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 600, color: 'var(--accent)', marginBottom: 8, lineHeight: 1.2 }}>
            Welcome to Librarium
          </div>
          <p style={{ color: 'var(--text2)', fontSize: 16, marginBottom: 20, maxWidth: 480 }}>
            Your modern book management platform. Discover, organize, and track your reading journey.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/books')}>
              <Icon n="book" s={15} /> Browse Books
            </button>
            {!user && (
              <button className="btn btn-secondary" onClick={() => navigate('/register')}>
                Create Account
              </button>
            )}
            {user && (
              <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
                Go to Dashboard
              </button>
            )}
          </div>
        </div>

        {/* Featured */}
        <div className="section-head">
          <div>
            <div className="section-title">Featured Books</div>
            <div className="section-sub">Recently added to the library</div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/books')}>
            View all <Icon n="arrow" s={13} />
          </button>
        </div>

        {loading ? <Loading /> : (
          <div className="books-grid">
            {books.map((b) => (
              <div key={b.id} className="card book-card" onClick={() => navigate(`/books/${b.id}`)}>
                <div className="book-cover">{GENRE_EMOJIS[b.genre] || '📚'}</div>
                <span className="book-genre-badge">{b.genre}</span>
                <div className="book-title">{b.title}</div>
                <div className="book-author">{b.author}</div>
                <div className="book-meta">
                  ⭐ {b.rating}
                  <span style={{ marginLeft: 'auto' }}>
                    <span className={`badge badge-${b.available ? 'success' : 'warn'}`}>
                      {b.available ? 'Available' : 'Borrowed'}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
