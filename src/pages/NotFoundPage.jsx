import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="notfound-wrap">
      <div className="notfound-code">404</div>
      <div className="notfound-title">Page not found</div>
      <div className="notfound-sub">
        The page you're looking for doesn't exist or has been moved.
      </div>
      <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Go Home</button>
        <button className="btn btn-secondary" onClick={() => navigate('/books')}>Browse Books</button>
      </div>
    </div>
  );
}
