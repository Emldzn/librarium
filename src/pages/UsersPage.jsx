import { useEffect, useMemo, useState } from 'react';
import AppShell from '../layouts/AppShell';
import { Loading } from '../components/States';
import Icon from '../components/Icon';
import { api } from '../services/api';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.getUsers().then((u) => { setUsers(u); setLoading(false); });
  }, []);

  const filtered = useMemo(() =>
    users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    ), [users, search]);

  return (
    <AppShell title="Users">
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon"><Icon n="search" s={15} /></span>
          <input className="search-input" placeholder="Search users…"
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {loading ? <Loading /> : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>User</th><th>Role</th><th>Books Added</th><th>Joined</th></tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar" style={{ width: 32, height: 32, fontSize: 13 }}>{u.name[0]}</div>
                      <div>
                        <div style={{ fontWeight: 500 }}>{u.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text3)' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={`role-chip role-${u.role}`}>{u.role}</span></td>
                  <td style={{ color: 'var(--text2)' }}>{u.booksAdded}</td>
                  <td style={{ color: 'var(--text2)', fontSize: 13 }}>{u.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AppShell>
  );
}
