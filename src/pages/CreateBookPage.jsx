import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../layouts/AppShell';
import BookForm from '../components/BookForm';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';

export default function CreateBookPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const submit = async (data) => {
    setLoading(true);
    try {
      const b = await api.createBook(data);
      toast('Book added!');
      navigate(`/books/${b.id}`);
    } catch (e) {
      toast(e.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell title="Add Book">
      <div style={{ maxWidth: 680 }}>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/books')} style={{ marginBottom: 20 }}>
          ← Back
        </button>
        <div className="card">
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, marginBottom: 20 }}>
            Add New Book
          </div>
          <BookForm onSubmit={submit} loading={loading} />
        </div>
      </div>
    </AppShell>
  );
}
