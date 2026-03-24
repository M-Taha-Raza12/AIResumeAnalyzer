import { useState } from 'react';
import { rewriteResume } from '../config/api';

export default function RewritePanel({ resumeText, resumeId }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRewrite = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await rewriteResume(resumeText, resumeId);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card animate-in animate-in-delay-4">
      <div className="card-header">
        <div className="card-icon" style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#c084fc' }}>
          ✍️
        </div>
        <div>
          <div className="card-title">AI Resume Rewriter</div>
          <div className="card-subtitle">Let AI enhance your resume content</div>
        </div>
      </div>

      {!result && (
        <>
          <p style={{
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            marginBottom: '16px',
            lineHeight: 1.6,
          }}>
            Our AI will rewrite your resume using stronger action verbs, measurable achievements,
            and ATS-friendly formatting.
          </p>
          <button
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={handleRewrite}
            disabled={loading || !resumeText}
          >
            {loading ? (
              <>
                <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }}></span>
                Rewriting...
              </>
            ) : '✨ Improve My Resume'}
          </button>
          {error && (
            <div style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '8px' }}>{error}</div>
          )}
        </>
      )}

      {result && (
        <div>
          {result.improvement_summary && (
            <div style={{
              padding: '12px 16px',
              background: 'rgba(168, 85, 247, 0.08)',
              borderLeft: '3px solid #a855f7',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              marginBottom: '20px',
              lineHeight: 1.6,
            }}>
              {result.improvement_summary}
            </div>
          )}

          {result.changes_made && result.changes_made.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <div style={{
                fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.5px', marginBottom: '12px', color: 'var(--text-muted)',
              }}>
                Changes Made
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {result.changes_made.map((change, i) => (
                  <div className="comparison-grid" key={i}>
                    <div className="comparison-panel">
                      <div className="comparison-panel-title">
                        <span style={{ color: 'var(--error)' }}>✕</span> Original
                      </div>
                      <div className="comparison-text">{change.original}</div>
                    </div>
                    <div className="comparison-panel" style={{ borderColor: 'rgba(16, 185, 129, 0.2)' }}>
                      <div className="comparison-panel-title">
                        <span style={{ color: 'var(--success)' }}>✓</span> Improved
                      </div>
                      <div className="comparison-text">{change.improved}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.improved_text && (
            <div>
              <div style={{
                fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.5px', marginBottom: '10px', color: 'var(--text-muted)',
              }}>
                Full Improved Resume
              </div>
              <div style={{
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '16px',
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                whiteSpace: 'pre-wrap',
                maxHeight: '400px',
                overflowY: 'auto',
              }}>
                {result.improved_text}
              </div>
            </div>
          )}

          <button
            className="btn btn-secondary"
            style={{ marginTop: '16px', width: '100%' }}
            onClick={() => setResult(null)}
          >
            🔄 Rewrite Again
          </button>
        </div>
      )}
    </div>
  );
}
