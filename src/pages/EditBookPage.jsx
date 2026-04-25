import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AppShell from '../layouts/AppShell';
import BookForm from '../components/BookForm';
import { Loading, ErrorMsg } from '../components/States';
import { useToast } from '../context/ToastContext';
import { useBook } from '../hooks/useBooks';
import { api } from '../services/api';

export default function EditBookPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { book, loading, error } = useBook(id);
  const [saving, setSaving] = useState(false);

  const submit = async (data) => {
    setSaving(true);
    try {
      await api.updateBook(book.id, data);
      toast('Book updated!');
      navigate(`/books/${book.id}`);
    } catch (e) {
      toast(e.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <AppShell title="Edit Book"><Loading /></AppShell>;
  if (error) return <AppShell title="Edit Book"><ErrorMsg msg={error} /></AppShell>;

  return (
    <AppShell title={`Edit: ${book?.title}`}>
      <div style={{ maxWidth: 680 }}>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/books/${id}`)} style={{ marginBottom: 20 }}>
          ← Back to Book
        </button>
        <div className="card">
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, marginBottom: 20 }}>
            Edit Book
          </div>
          <BookForm initial={book} onSubmit={submit} loading={saving} />
        </div>
      </div>
    </AppShell>
  );
}
