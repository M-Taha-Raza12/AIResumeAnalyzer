import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <div className="navbar-brand-icon">📄</div>
          <span>ResumeAI</span>
        </div>
        <div className="navbar-links">
          <button
            className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={() => navigate('/')}
          >
            Home
          </button>
          <button
            className={`navbar-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
            onClick={() => navigate('/dashboard')}
          >
            Analyzer
          </button>
          {user ? (
            <button className="btn btn-sm btn-secondary" onClick={onLogout}>
              Logout
            </button>
          ) : (
            <button className="btn btn-sm btn-primary" onClick={() => navigate('/auth')}>
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
