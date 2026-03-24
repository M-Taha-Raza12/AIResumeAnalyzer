export default function SuggestionsPanel({ suggestions, strengths, missingSections, summary }) {
  if (!suggestions && !strengths && !summary) return null;

  return (
    <div className="card animate-in animate-in-delay-2">
      <div className="card-header">
        <div className="card-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
          💡
        </div>
        <div>
          <div className="card-title">AI Suggestions</div>
          <div className="card-subtitle">{suggestions?.length || 0} improvements found</div>
        </div>
      </div>

      {summary && (
        <div style={{
          padding: '12px 16px',
          background: 'var(--bg-glass)',
          borderRadius: 'var(--radius-md)',
          marginBottom: '16px',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
          borderLeft: '3px solid var(--accent-primary)',
        }}>
          {summary}
        </div>
      )}

      {strengths && strengths.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            color: 'var(--success)',
            marginBottom: '10px',
          }}>
            ✅ Strengths
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {strengths.map((s, i) => (
              <div key={i} style={{
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                padding: '8px 12px',
                background: 'var(--success-bg)',
                borderRadius: 'var(--radius-sm)',
                borderLeft: '3px solid var(--success)',
              }}>
                {s}
              </div>
            ))}
          </div>
        </div>
      )}

      {missingSections && missingSections.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            color: 'var(--error)',
            marginBottom: '10px',
          }}>
            ⚠️ Missing Sections
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {missingSections.map((s, i) => (
              <span key={i} className="badge badge-error">{s}</span>
            ))}
          </div>
        </div>
      )}

      {suggestions && suggestions.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            color: 'var(--text-muted)',
            marginBottom: '4px',
          }}>
            Suggestions
          </div>
          {suggestions.map((s, i) => {
            const suggestion = typeof s === 'string' ? { suggestion: s, severity: 'important', category: 'general' } : s;
            return (
              <div className="suggestion-item" key={i}>
                <div className={`suggestion-severity ${suggestion.severity || 'important'}`} />
                <div className="suggestion-content">
                  <div className="suggestion-category">{suggestion.category || 'General'}</div>
                  <div className="suggestion-text">{suggestion.suggestion || s}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
