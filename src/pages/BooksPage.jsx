import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../layouts/AppShell';
import { Loading, Empty } from '../components/States';
import ConfirmModal from '../components/ConfirmModal';
import Icon from '../components/Icon';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useBooks } from '../hooks/useBooks';
import { api } from '../services/api';
import { GENRES, GENRE_EMOJIS } from '../utils/constants';

const PER_PAGE = 9;

export default function BooksPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();
  const { books, loading, reload } = useBooks();

  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('title');
  const [page, setPage] = useState(1);
  const [delTarget, setDelTarget] = useState(null);

  const filtered = useMemo(() => {
    let b = [...books];
    if (search) b = b.filter((x) => x.title.toLowerCase().includes(search.toLowerCase()) || x.author.toLowerCase().includes(search.toLowerCase()));
    if (genre) b = b.filter((x) => x.genre === genre);
    if (status === 'available') b = b.filter((x) => x.available);
    if (status === 'borrowed') b = b.filter((x) => !x.available);
    b.sort((a, z) => {
      if (sort === 'title') return a.title.localeCompare(z.title);
      if (sort === 'rating') return z.rating - a.rating;
      if (sort === 'year') return z.year - a.year;
      return 0;
    });
    return b;
  }, [books, search, genre, sort, status]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const sliced = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const confirmDelete = async () => {
    await api.deleteBook(delTarget.id);
    setDelTarget(null);
    toast('Book deleted');
    reload();
  };

  const handleSearch = (val) => { setSearch(val); setPage(1); };
  const handleFilter = (setter) => (e) => { setter(e.target.value); setPage(1); };

  return (
    <AppShell title="Books">
      {/* Toolbar */}
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon"><Icon n="search" s={15} /></span>
          <input className="search-input" placeholder="Search title or author…"
            value={search} onChange={(e) => handleSearch(e.target.value)} />
        </div>
        <select className="filter-select" value={genre} onChange={handleFilter(setGenre)}>
          <option value="">All genres</option>
          {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <select className="filter-select" value={status} onChange={handleFilter(setStatus)}>
          <option value="">All status</option>
          <option value="available">Available</option>
          <option value="borrowed">Borrowed</option>
        </select>
        <select className="filter-select" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="title">Sort: A–Z</option>
          <option value="rating">Sort: Rating</option>
          <option value="year">Sort: Newest</option>
        </select>
        {user && (
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/books/create')}>
            <Icon n="plus" s={14} /> Add Book
          </button>
        )}
      </div>

      <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 14 }}>
        {filtered.length} book{filtered.length !== 1 ? 's' : ''} found
      </div>

      {loading ? <Loading /> : sliced.length === 0 ? (
        <Empty icon="🔍" title="No books found" sub="Try adjusting your search or filters" />
      ) : (
        <div className="books-grid">
          {sliced.map((b) => (
            <div key={b.id} className="card book-card">
              <div className="book-cover" onClick={() => navigate(`/books/${b.id}`)}>
                {GENRE_EMOJIS[b.genre] || '📚'}
              </div>
              <span className="book-genre-badge">{b.genre}</span>
              <div className="book-title" onClick={() => navigate(`/books/${b.id}`)} style={{ cursor: 'pointer' }}>
                {b.title}
              </div>
              <div className="book-author">{b.author}</div>
              <div className="book-meta">
                ⭐ {b.rating}
                <span className={`badge badge-${b.available ? 'success' : 'warn'}`} style={{ marginLeft: 'auto', fontSize: 11 }}>
                  {b.available ? 'Available' : 'Borrowed'}
                </span>
              </div>
              {user && (
                <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                  <button className="btn btn-ghost btn-sm btn-icon" title="View" onClick={() => navigate(`/books/${b.id}`)}>
                    <Icon n="eye" s={13} />
                  </button>
                  <button className="btn btn-ghost btn-sm btn-icon" title="Edit" onClick={() => navigate(`/books/${b.id}/edit`)}>
                    <Icon n="edit" s={13} />
                  </button>
                  {user.role === 'admin' && (
                    <button className="btn btn-ghost btn-sm btn-icon" title="Delete"
                      style={{ color: 'var(--danger)' }} onClick={() => setDelTarget(b)}>
                      <Icon n="trash" s={13} />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <div className="pagination">
          <button className="page-btn" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>‹</button>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i + 1} className={`page-btn${page === i + 1 ? ' active' : ''}`} onClick={() => setPage(i + 1)}>
              {i + 1}
            </button>
          ))}
          <button className="page-btn" disabled={page === pages} onClick={() => setPage((p) => p + 1)}>›</button>
        </div>
      )}

      {delTarget && (
        <ConfirmModal
          title={`Delete "${delTarget.title}"?`}
          sub="This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={() => setDelTarget(null)}
        />
      )}
    </AppShell>
  );
}
