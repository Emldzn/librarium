import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AppShell from '../layouts/AppShell';
import { Loading, ErrorMsg } from '../components/States';
import ConfirmModal from '../components/ConfirmModal';
import Icon from '../components/Icon';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useBook } from '../hooks/useBooks';
import { api } from '../services/api';
import { GENRE_EMOJIS } from '../utils/constants';

export default function BookDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();
  const { book, setBook, loading, error } = useBook(id);
  const [delOpen, setDelOpen] = useState(false);

  const doDelete = async () => {
    await api.deleteBook(book.id);
    toast('Book deleted');
    navigate('/books');
  };

  const toggleAvail = async () => {
    const nb = await api.updateBook(book.id, { available: !book.available });
    setBook(nb);
    toast(`Marked as ${nb.available ? 'available' : 'borrowed'}`);
  };

  if (loading) return <AppShell title="Book"><Loading /></AppShell>;
  if (error) return <AppShell title="Book"><ErrorMsg msg={error} /></AppShell>;
  if (!book) return <AppShell title="Book"><div>Book not found</div></AppShell>;

  return (
    <AppShell title={book.title}>
      <div style={{ maxWidth: 800 }}>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/books')} style={{ marginBottom: 20 }}>
          ← Back to Books
        </button>

        <div className="detail-hero">
          <div className="detail-cover">{GENRE_EMOJIS[book.genre] || '📚'}</div>
          <div className="detail-meta">
            <h1>{book.title}</h1>
            <div className="author">by {book.author}</div>
            <div className="meta-row">
              <span className="meta-pill">{book.genre}</span>
              <span className="meta-pill">{book.year > 0 ? book.year : `${Math.abs(book.year)} BC`}</span>
              <span className="meta-pill">{book.pages} pages</span>
              <span className="meta-pill">⭐ {book.rating}</span>
            </div>
            <span className={`badge badge-${book.available ? 'success' : 'warn'}`} style={{ marginBottom: 16 }}>
              {book.available ? 'Available' : 'Currently Borrowed'}
            </span>
            <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 4 }}>ISBN: {book.isbn}</div>

            {user && (
              <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
                <button className="btn btn-secondary btn-sm" onClick={toggleAvail}>
                  {book.available ? 'Mark as Borrowed' : 'Mark as Available'}
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/books/${book.id}/edit`)}>
                  <Icon n="edit" s={13} /> Edit
                </button>
                {user.role === 'admin' && (
                  <button className="btn btn-danger btn-sm" onClick={() => setDelOpen(true)}>
                    <Icon n="trash" s={13} /> Delete
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div style={{ fontWeight: 500, marginBottom: 10, fontSize: 15 }}>About this book</div>
          <p style={{ color: 'var(--text2)', lineHeight: 1.7 }}>{book.description}</p>
        </div>
      </div>

      {delOpen && (
        <ConfirmModal
          title={`Delete "${book.title}"?`}
          sub="This cannot be undone."
          onConfirm={doDelete}
          onCancel={() => setDelOpen(false)}
        />
      )}
    </AppShell>
  );
}
