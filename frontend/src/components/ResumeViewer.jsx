export default function ResumeViewer({ parsedData }) {
  if (!parsedData) return null;

  const sections = [
    { key: 'summary', label: 'Summary', icon: '📋' },
    { key: 'contact', label: 'Contact Info', icon: '👤' },
    { key: 'experience', label: 'Experience', icon: '💼' },
    { key: 'education', label: 'Education', icon: '🎓' },
    { key: 'skills', label: 'Skills', icon: '⚡' },
    { key: 'projects', label: 'Projects', icon: '🚀' },
    { key: 'certifications', label: 'Certifications', icon: '🏆' },
  ];

  const hasSections = sections.some(s => parsedData[s.key] && parsedData[s.key].trim());

  if (!hasSections) return null;

  return (
    <div className="card animate-in animate-in-delay-2">
      <div className="card-header">
        <div className="card-icon" style={{ background: 'rgba(236, 72, 153, 0.15)', color: '#f472b6' }}>
          📑
        </div>
        <div>
          <div className="card-title">Parsed Resume</div>
          <div className="card-subtitle">Extracted sections from your resume</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {sections.map(({ key, label, icon }) => {
          const content = parsedData[key];
          if (!content || !content.trim()) return null;
          return (
            <div key={key} style={{
              background: 'var(--bg-glass)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '14px 16px',
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '8px',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}>
                <span>{icon}</span> {label}
              </div>
              <div style={{
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                whiteSpace: 'pre-wrap',
              }}>
                {content}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
