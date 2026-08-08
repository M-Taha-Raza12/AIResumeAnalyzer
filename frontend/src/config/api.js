const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export async function uploadResume(file, userId = null) {
  const formData = new FormData();
  formData.append('file', file);
  if (userId) formData.append('user_id', userId);

  const res = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || 'Upload failed');
  }
  return res.json();
}

export async function analyzeResume(resumeText, resumeId = null, userId = null) {
  const formData = new FormData();
  formData.append('resume_text', resumeText);
  if (resumeId) formData.append('resume_id', resumeId);
  if (userId) formData.append('user_id', userId);

  const res = await fetch(`${API_BASE}/analyze`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || 'Analysis failed');
  }
  return res.json();
}

export async function matchJob(resumeText, jobDescription, resumeId = null, userId = null) {
  const formData = new FormData();
  formData.append('resume_text', resumeText);
  formData.append('job_description', jobDescription);
  if (resumeId) formData.append('resume_id', resumeId);
  if (userId) formData.append('user_id', userId);

  const res = await fetch(`${API_BASE}/match`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || 'Matching failed');
  }
  return res.json();
}

export async function rewriteResume(resumeText, resumeId = null, userId = null) {
  const formData = new FormData();
  formData.append('resume_text', resumeText);
  if (resumeId) formData.append('resume_id', resumeId);
  if (userId) formData.append('user_id', userId);

  const res = await fetch(`${API_BASE}/rewrite`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || 'Rewrite failed');
  }
  return res.json();
}

export async function getInterviewQuestions(resumeText) {
  const formData = new FormData();
  formData.append('resume_text', resumeText);

  const res = await fetch(`${API_BASE}/interview-questions`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || 'Failed to generate questions');
  }
  return res.json();
}
