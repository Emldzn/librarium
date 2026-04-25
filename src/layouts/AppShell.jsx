import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Icon from '../components/Icon';

function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const go = (to) => { navigate(to); onClose?.(); };

  const doLogout = () => {
    logout();
    toast('Logged out', 'info');
    navigate('/login');
  };

  const isActive = (p) =>
    p === '/' ? location.pathname === '/' : location.pathname.startsWith(p);

  const navItems = [
    { icon: 'home', label: 'Home', path: '/' },
    { icon: 'chart', label: 'Dashboard', path: '/dashboard', auth: true },
    { icon: 'book', label: 'Books', path: '/books' },
    { icon: 'users', label: 'Users', path: '/admin', auth: true, admin: true },
    { icon: 'shield', label: 'Admin Panel', path: '/admin-panel', auth: true, admin: true },
    { icon: 'user', label: 'Profile', path: '/profile', auth: true },
    { icon: 'settings', label: 'Settings', path: '/settings', auth: true },
  ];

  return (
    <aside className={`sidebar${open ? ' open' : ''}`}>
      <div className="sidebar-logo">
        <h1>Librarium</h1>
        <span>Book Management</span>
      </div>
      <nav className="sidebar-nav">
        <div className="nav-section">Navigation</div>
        {navItems
          .filter((i) => !i.auth || user)
          .filter((i) => !i.admin || user?.role === 'admin')
          .map((i) => (
            <div
              key={i.path}
              className={`nav-item${isActive(i.path) ? ' active' : ''}`}
              onClick={() => go(i.path)}
            >
              <Icon n={i.icon} s={16} />
              {i.label}
            </div>
          ))}
        {!user && (
          <>
            <div className="nav-section" style={{ marginTop: 8 }}>Account</div>
            <div className={`nav-item${location.pathname === '/login' ? ' active' : ''}`} onClick={() => go('/login')}>
              <Icon n="user" s={16} /> Login
            </div>
            <div className={`nav-item${location.pathname === '/register' ? ' active' : ''}`} onClick={() => go('/register')}>
              <Icon n="check" s={16} /> Register
            </div>
          </>
        )}
      </nav>
      {user && (
        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="avatar">{user.name[0]}</div>
            <div className="user-info">
              <div className="user-name">{user.name}</div>
              <div className="user-role">
                <span className={`role-chip role-${user.role}`}>{user.role}</span>
              </div>
            </div>
            <button className="logout-btn" onClick={doLogout} title="Logout">
              <Icon n="logout" s={15} />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}

export default function AppShell({ children, title }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <div className={`overlay-bg${sidebarOpen ? ' show' : ''}`} onClick={() => setSidebarOpen(false)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="mobile-menu-btn" onClick={() => setSidebarOpen((o) => !o)}>
              <Icon n="menu" s={20} />
            </button>
            {title && <h2 className="topbar-title">{title}</h2>}
          </div>
        </header>
        <main className="page-wrap">{children}</main>
      </div>
    </div>
  );
}
