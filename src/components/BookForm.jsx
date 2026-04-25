import { useState } from 'react';
import { GENRES } from '../utils/constants';

export default function BookForm({ initial = {}, onSubmit, loading }) {
  const [form, setForm] = useState({
    title: '', author: '', genre: GENRES[0], year: 2020,
    isbn: '', pages: 200, rating: 4.0, description: '',
    ...initial,
  });
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.author.trim()) e.author = 'Author is required';
    if (!form.isbn.trim()) e.isbn = 'ISBN is required';
    if (!form.year || form.year < -3000 || form.year > new Date().getFullYear() + 1)
      e.year = 'Valid year required';
    if (!form.pages || form.pages < 1) e.pages = 'Pages must be positive';
    if (!form.description.trim()) e.description = 'Description is required';
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSubmit(form);
  };

  const Field = ({ k, label, type = 'text', opts = {} }) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      {type === 'textarea' ? (
        <textarea
          className={`form-input${errors[k] ? ' error' : ''}`}
          value={form[k]} onChange={(e) => set(k, e.target.value)} rows={3}
        />
      ) : type === 'select' ? (
        <select className="form-input" value={form[k]} onChange={(e) => set(k, e.target.value)}>
          {opts.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input
          type={type}
          className={`form-input${errors[k] ? ' error' : ''}`}
          value={form[k]}
          onChange={(e) => set(k, type === 'number' ? +e.target.value : e.target.value)}
          {...(type === 'number' ? { min: opts.min, max: opts.max, step: opts.step || 1 } : {})}
        />
      )}
      {errors[k] && <div className="form-error">{errors[k]}</div>}
    </div>
  );

  return (
    <>
      <div className="form-row">
        <Field k="title" label="Title" />
        <Field k="author" label="Author" />
      </div>
      <div className="form-row">
        <Field k="genre" label="Genre" type="select" opts={{ options: GENRES }} />
        <Field k="year" label="Year" type="number" opts={{ min: -3000, max: 2026 }} />
      </div>
      <div className="form-row">
        <Field k="isbn" label="ISBN" />
        <Field k="pages" label="Pages" type="number" opts={{ min: 1 }} />
      </div>
      <Field k="rating" label="Rating (0–5)" type="number" opts={{ min: 0, max: 5, step: 0.1 }} />
      <Field k="description" label="Description" type="textarea" />
      <button
        className="btn btn-primary btn-full"
        onClick={submit}
        disabled={loading}
        style={{ marginTop: 8 }}
      >
        {loading ? 'Saving…' : 'Save Book'}
      </button>
    </>
  );
}
