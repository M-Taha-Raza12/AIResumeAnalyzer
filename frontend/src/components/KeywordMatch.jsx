import { useState } from 'react';
import { matchJob } from '../config/api';

export default function KeywordMatch({ resumeText, resumeId }) {
  const [jobDesc, setJobDesc] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleMatch = async () => {
    if (!jobDesc.trim() || jobDesc.trim().length < 20) {
      setError('Please enter a more detailed job description.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const data = await matchJob(resumeText, jobDesc, resumeId);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getMatchColor = (pct) => {
    if (pct >= 70) return '#10b981';
    if (pct >= 50) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="card animate-in animate-in-delay-3">
      <div className="card-header">
        <div className="card-icon" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' }}>
          🔍
        </div>
        <div>
          <div className="card-title">Job Match Analysis</div>
          <div className="card-subtitle">Compare your resume against a job description</div>
        </div>
      </div>

      <textarea
        className="textarea"
        placeholder="Paste the job description here to see how well your resume matches..."
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
        rows={4}
      />

      {error && (
        <div style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '8px' }}>{error}</div>
      )}

      <button
        className="btn btn-primary"
        style={{ marginTop: '12px', width: '100%' }}
        onClick={handleMatch}
        disabled={loading || !resumeText}
      >
        {loading ? (
          <>
            <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }}></span>
            Analyzing Match...
          </>
        ) : '🎯 Check Match'}
      </button>

      {result && (
        <div style={{ marginTop: '20px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '16px',
            background: 'var(--bg-glass)',
            borderRadius: 'var(--radius-md)',
            marginBottom: '16px',
          }}>
            <div style={{
              fontSize: '2.5rem',
              fontWeight: 800,
              color: getMatchColor(result.match_percentage),
              lineHeight: 1,
            }}>
              {result.match_percentage}%
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Match Score</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {result.total_job_keywords} keywords analyzed
              </div>
            </div>
          </div>

          {result.matched_keywords && result.matched_keywords.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <div style={{
                fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.5px', marginBottom: '8px', color: 'var(--success)',
              }}>
                ✅ Matched Keywords ({result.matched_keywords.length})
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {result.matched_keywords.map((kw, i) => (
                  <span className="keyword-tag matched" key={i}>{kw}</span>
                ))}
              </div>
            </div>
          )}

          {result.missing_keywords && result.missing_keywords.length > 0 && (
            <div>
              <div style={{
                fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.5px', marginBottom: '8px', color: 'var(--error)',
              }}>
                ❌ Missing Keywords ({result.missing_keywords.length})
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {result.missing_keywords.map((kw, i) => (
                  <span className="keyword-tag missing" key={i}>{kw}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
