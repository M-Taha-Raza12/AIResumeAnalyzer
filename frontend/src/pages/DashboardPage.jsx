import { useState } from 'react';
import ResumeUpload from '../components/ResumeUpload';
import ScoreDisplay from '../components/ScoreDisplay';
import SuggestionsPanel from '../components/SuggestionsPanel';
import KeywordMatch from '../components/KeywordMatch';
import RewritePanel from '../components/RewritePanel';
import ResumeViewer from '../components/ResumeViewer';
import { uploadResume, analyzeResume } from '../config/api';

export default function DashboardPage({ user }) {
  const [step, setStep] = useState('upload'); // upload | loading | results
  const [resumeData, setResumeData] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  const handleUpload = async (file) => {
    setStep('loading');
    setError('');
    try {
      // Step 1: Upload
      const uploadResult = await uploadResume(file, user?.id);
      setResumeData(uploadResult);

      // Step 2: Analyze
      const analysisResult = await analyzeResume(
        uploadResult.resume_text,
        uploadResult.resume_id,
        user?.id
      );
      setAnalysis(analysisResult);
      setStep('results');
    } catch (err) {
      setError(err.message);
      setStep('upload');
    }
  };

  const handleReset = () => {
    setStep('upload');
    setResumeData(null);
    setAnalysis(null);
    setError('');
    setActiveTab('overview');
  };

  const tabs = [
    { key: 'overview', label: '📊 Overview' },
    { key: 'suggestions', label: '💡 Suggestions' },
    { key: 'match', label: '🔍 Job Match' },
    { key: 'rewrite', label: '✍️ Rewriter' },
    { key: 'resume', label: '📑 Resume' },
  ];

  return (
    <div className="page-wrapper">
      <div className="dashboard">
        <div className="dashboard-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1>Resume Analyzer</h1>
              <p>Upload your resume and let AI do the rest</p>
            </div>
            {step === 'results' && (
              <button className="btn btn-secondary" onClick={handleReset}>
                📤 New Analysis
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="animate-in" style={{
            padding: '14px 18px',
            background: 'var(--error-bg)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--error)',
            fontSize: '0.85rem',
            marginBottom: '24px',
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Upload Step */}
        {step === 'upload' && (
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <ResumeUpload onUpload={handleUpload} />
          </div>
        )}

        {/* Loading Step */}
        {step === 'loading' && (
          <div className="loading-overlay animate-in">
            <div className="spinner" style={{ width: 56, height: 56 }}></div>
            <div className="loading-text" style={{ fontSize: '1rem' }}>
              🧠 AI is analyzing your resume...
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              This usually takes 10-30 seconds
            </div>
          </div>
        )}

        {/* Results Step */}
        {step === 'results' && analysis && (
          <>
            <div className="tabs animate-in">
              {tabs.map(tab => (
                <button
                  key={tab.key}
                  className={`tab ${activeTab === tab.key ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <div className="dashboard-grid">
                <ScoreDisplay
                  score={analysis.score}
                  categoryScores={analysis.category_scores}
                />
                <SuggestionsPanel
                  suggestions={analysis.suggestions?.slice(0, 3)}
                  strengths={analysis.strengths?.slice(0, 3)}
                  summary={analysis.summary}
                />
              </div>
            )}

            {activeTab === 'suggestions' && (
              <SuggestionsPanel
                suggestions={analysis.suggestions}
                strengths={analysis.strengths}
                missingSections={analysis.missing_sections}
                summary={analysis.summary}
              />
            )}

            {activeTab === 'match' && (
              <KeywordMatch
                resumeText={resumeData?.resume_text}
                resumeId={resumeData?.resume_id}
              />
            )}

            {activeTab === 'rewrite' && (
              <RewritePanel
                resumeText={resumeData?.resume_text}
                resumeId={resumeData?.resume_id}
              />
            )}

            {activeTab === 'resume' && (
              <ResumeViewer parsedData={resumeData?.parsed_data} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
