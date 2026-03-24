import { useEffect, useState } from 'react';

export default function ScoreDisplay({ score, categoryScores }) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = score || 0;
    const duration = 1500;
    const step = duration / end || 1;

    const timer = setInterval(() => {
      start += 1;
      setAnimatedScore(start);
      if (start >= end) clearInterval(timer);
    }, step);

    return () => clearInterval(timer);
  }, [score]);

  const circumference = 2 * Math.PI * 72;
  const offset = circumference - (circumference * (animatedScore / 100));

  const getScoreColor = (s) => {
    if (s >= 80) return '#10b981';
    if (s >= 60) return '#f59e0b';
    if (s >= 40) return '#f97316';
    return '#ef4444';
  };

  const getScoreLabel = (s) => {
    if (s >= 80) return 'Excellent';
    if (s >= 60) return 'Good';
    if (s >= 40) return 'Needs Work';
    return 'Poor';
  };

  const color = getScoreColor(animatedScore);

  const categories = categoryScores ? [
    { label: 'Content Quality', key: 'content_quality', icon: '📝' },
    { label: 'Structure', key: 'structure', icon: '🏗️' },
    { label: 'Skills', key: 'skills_presentation', icon: '⚡' },
    { label: 'ATS Score', key: 'ats_compatibility', icon: '🤖' },
  ] : [];

  return (
    <div className="card animate-in animate-in-delay-1">
      <div className="card-header">
        <div className="card-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34d399' }}>
          📊
        </div>
        <div>
          <div className="card-title">Resume Score</div>
          <div className="card-subtitle">{getScoreLabel(animatedScore)}</div>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <span className={`badge ${score >= 70 ? 'badge-success' : score >= 50 ? 'badge-warning' : 'badge-error'}`}>
            {getScoreLabel(score)}
          </span>
        </div>
      </div>

      <div className="score-container">
        <div className="score-ring">
          <svg width="180" height="180" viewBox="0 0 180 180">
            <circle className="score-ring-bg" cx="90" cy="90" r="72" />
            <circle
              className="score-ring-fill"
              cx="90" cy="90" r="72"
              stroke={color}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ filter: `drop-shadow(0 0 8px ${color}40)` }}
            />
          </svg>
          <div className="score-value">
            <div className="score-number" style={{ color }}>{animatedScore}</div>
            <div className="score-label">out of 100</div>
          </div>
        </div>
      </div>

      {categories.length > 0 && (
        <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {categories.map(({ label, key, icon }) => {
            const val = categoryScores[key] || 0;
            return (
              <div className="score-bar-container" key={key}>
                <div className="score-bar-header">
                  <span style={{ color: 'var(--text-secondary)' }}>{icon} {label}</span>
                  <span style={{ color: getScoreColor(val), fontWeight: 600 }}>{val}%</span>
                </div>
                <div className="score-bar-track">
                  <div
                    className="score-bar-fill"
                    style={{
                      width: `${val}%`,
                      background: `linear-gradient(90deg, ${getScoreColor(val)}, ${getScoreColor(val)}88)`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
