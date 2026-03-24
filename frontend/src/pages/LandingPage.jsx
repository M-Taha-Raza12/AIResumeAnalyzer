import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: '🧠',
      title: 'AI-Powered Analysis',
      desc: 'Get deep insights on clarity, structure, and content quality using advanced AI models.',
      color: 'rgba(99, 102, 241, 0.15)',
    },
    {
      icon: '📊',
      title: 'Smart Scoring',
      desc: 'Receive a detailed score breakdown across content, structure, skills, and ATS compatibility.',
      color: 'rgba(16, 185, 129, 0.15)',
    },
    {
      icon: '🔍',
      title: 'Job Matching',
      desc: 'Compare your resume against job descriptions. Find missing keywords instantly.',
      color: 'rgba(59, 130, 246, 0.15)',
    },
    {
      icon: '✍️',
      title: 'AI Rewriter',
      desc: 'Transform weak bullet points into powerful, measurable achievement statements.',
      color: 'rgba(168, 85, 247, 0.15)',
    },
    {
      icon: '🎯',
      title: 'ATS Optimization',
      desc: 'Ensure your resume passes through Applicant Tracking Systems with high confidence.',
      color: 'rgba(245, 158, 11, 0.15)',
    },
    {
      icon: '🎤',
      title: 'Interview Prep',
      desc: 'Generate personalized mock interview questions based on your resume content.',
      color: 'rgba(236, 72, 153, 0.15)',
    },
  ];

  return (
    <div className="page-wrapper">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-badge animate-in">
          ✨ AI-Powered Resume Intelligence
        </div>
        <h1 className="animate-in animate-in-delay-1">
          Land Your Dream Job with{' '}
          <span className="gradient-text">AI Resume Analysis</span>
        </h1>
        <p className="animate-in animate-in-delay-2">
          Upload your resume and get instant AI-powered feedback, scoring,
          keyword matching, and intelligent rewriting suggestions.
        </p>
        <div className="hero-actions animate-in animate-in-delay-3">
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/dashboard')}>
            🚀 Analyze My Resume
          </button>
          <button className="btn btn-secondary btn-lg" onClick={() => navigate('/auth')}>
            Create Free Account
          </button>
        </div>
      </section>

      {/* Stats */}
      <section style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '48px',
        padding: '0 24px 60px',
        flexWrap: 'wrap',
      }}>
        {[
          { value: '50K+', label: 'Resumes Analyzed' },
          { value: '95%', label: 'User Satisfaction' },
          { value: '3x', label: 'More Interviews' },
          { value: '< 30s', label: 'Analysis Time' },
        ].map((stat, i) => (
          <div key={i} className="animate-in" style={{ animationDelay: `${i * 0.1}s`, textAlign: 'center' }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: 800,
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section className="features-section">
        <h2 className="animate-in">Everything You Need</h2>
        <p className="section-subtitle animate-in animate-in-delay-1">
          Comprehensive tools to perfect your resume and land more interviews
        </p>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className={`card feature-card animate-in`} key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="feature-icon" style={{ background: f.color }}>
                {f.icon}
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        textAlign: 'center',
        padding: '80px 24px',
      }}>
        <h2 className="animate-in" style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '16px' }}>
          Ready to Level Up Your Resume?
        </h2>
        <p className="animate-in animate-in-delay-1" style={{
          color: 'var(--text-muted)',
          marginBottom: '32px',
          maxWidth: '500px',
          marginLeft: 'auto',
          marginRight: 'auto',
        }}>
          Join thousands of job seekers who improved their resumes with AI and landed their dream jobs.
        </p>
        <button className="btn btn-primary btn-lg animate-in animate-in-delay-2" onClick={() => navigate('/dashboard')}>
          🚀 Get Started Free
        </button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 ResumeAI — AI-Powered Resume Analyzer. Built with ❤️</p>
      </footer>
    </div>
  );
}
