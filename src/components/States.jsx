export function Loading() {
  return (
    <div className="loading-wrap">
      <div className="spinner" />
      <span>Loading…</span>
    </div>
  );
}

export function Empty({ icon = '📚', title = 'Nothing here yet', sub = '', action = null }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <div className="empty-title">{title}</div>
      {sub && <div className="empty-sub">{sub}</div>}
      {action && <div style={{ marginTop: 16 }}>{action}</div>}
    </div>
  );
}

export function ErrorMsg({ msg }) {
  return (
    <div className="error-state">
      ⚠ {msg}
    </div>
  );
}
