import { useState, useRef } from 'react';

export default function ResumeUpload({ onUpload, loading }) {
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      validateAndSet(droppedFile);
    }
  };

  const validateAndSet = (f) => {
    const allowed = ['application/pdf', 'text/plain'];
    if (!allowed.includes(f.type)) {
      alert('Please upload a PDF or TXT file.');
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      alert('File too large. Max 10 MB.');
      return;
    }
    setFile(f);
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      validateAndSet(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (file && onUpload) {
      onUpload(file);
    }
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="card animate-in">
      <div className="card-header">
        <div className="card-icon" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}>
          📤
        </div>
        <div>
          <div className="card-title">Upload Resume</div>
          <div className="card-subtitle">PDF or TXT format, up to 10 MB</div>
        </div>
      </div>

      <div
        className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.txt"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
        <div className="upload-icon">📁</div>
        <div className="upload-title">
          {file ? file.name : 'Drop your resume here'}
        </div>
        <div className="upload-subtitle">
          {file
            ? `${formatSize(file.size)} • Click to change`
            : 'or click to browse files'}
        </div>
      </div>

      {file && (
        <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
          <button
            className="btn btn-primary"
            style={{ flex: 1 }}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }}></span>
                Uploading...
              </>
            ) : (
              '🚀 Analyze Resume'
            )}
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => setFile(null)}
            disabled={loading}
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
