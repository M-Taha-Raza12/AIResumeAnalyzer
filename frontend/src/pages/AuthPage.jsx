import { useState } from 'react';
import { supabase } from '../config/supabase';
import { useNavigate } from 'react-router-dom';

export default function AuthPage({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      if (isLogin) {
        const { data, error: authError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (authError) throw authError;
        if (onAuth) onAuth(data.user);
        navigate('/dashboard');
      } else {
        const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
          },
        });
        if (authError) throw authError;
        setMessage('Check your email for a confirmation link!');
        if (data.user && onAuth) onAuth(data.user);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="card auth-card animate-in">
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div className="navbar-brand-icon" style={{
            width: '48px', height: '48px', fontSize: '1.4rem',
            margin: '0 auto 16px',
          }}>
            📄
          </div>
          <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="auth-subtitle">
            {isLogin ? 'Sign in to access your resume analyses' : 'Start analyzing your resumes with AI'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                className="input"
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          {error && (
            <div style={{
              color: 'var(--error)', fontSize: '0.8rem',
              padding: '8px 12px', background: 'var(--error-bg)',
              borderRadius: 'var(--radius-sm)', marginBottom: '12px',
            }}>
              {error}
            </div>
          )}

          {message && (
            <div style={{
              color: 'var(--success)', fontSize: '0.8rem',
              padding: '8px 12px', background: 'var(--success-bg)',
              borderRadius: 'var(--radius-sm)', marginBottom: '12px',
            }}>
              {message}
            </div>
          )}

          <button
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }}></span>
                {isLogin ? 'Signing in...' : 'Creating account...'}
              </>
            ) : (
              isLogin ? 'Sign In' : 'Create Account'
            )}
          </button>
        </form>

        <div className="auth-toggle">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => { setIsLogin(!isLogin); setError(''); setMessage(''); }}>
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/dashboard')}>
            Skip — Use without account →
          </button>
        </div>
      </div>
    </div>
  );
}
