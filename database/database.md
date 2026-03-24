📄 Database_Design.md
# 🗄️ AI Resume Analyzer — Database Design

## 🧩 1. Overview

This database schema is designed for an AI-powered Resume Analyzer system using **PostgreSQL (via Supabase)**.

It supports:
- User management
- Resume storage
- AI analysis results
- Job matching
- Logs & analytics

---

## 👤 2. Users Table

### Purpose
Stores user account information.

### Schema

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
Notes

Can integrate with Supabase Auth

id is used as foreign key in other tables

📄 3. Resumes Table
Purpose

Stores uploaded resumes and parsed content.

Schema
CREATE TABLE resumes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    file_url TEXT,
    original_text TEXT,
    parsed_data JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
Notes

parsed_data stores structured resume info (skills, education, etc.)

file_url links to Supabase Storage

📊 4. Analyses Table
Purpose

Stores AI-generated analysis results.

Schema
CREATE TABLE analyses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID REFERENCES resumes(id) ON DELETE CASCADE,
    score INTEGER CHECK (score >= 0 AND score <= 100),
    suggestions JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
Notes

Each resume can have multiple analyses (versioning possible)

🔍 5. Job Matches Table
Purpose

Stores job-specific matching results.

Schema
CREATE TABLE job_matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID REFERENCES resumes(id) ON DELETE CASCADE,
    job_description TEXT,
    match_percentage INTEGER CHECK (match_percentage >= 0 AND match_percentage <= 100),
    missing_keywords JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
Notes

Enables job-specific optimization tracking

✍️ 6. Resume Versions Table (Optional but Powerful)
Purpose

Track improved/re-written versions of resumes.

Schema
CREATE TABLE resume_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID REFERENCES resumes(id) ON DELETE CASCADE,
    version_number INTEGER,
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
Notes

Useful for “Before vs After” feature

📈 7. Analytics / Logs Table
Purpose

Track user activity and system usage.

Schema
CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action_type TEXT,
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
Example Actions

UPLOAD_RESUME

ANALYZE_RESUME

MATCH_JOB

REWRITE_RESUME

🤖 8. AI Requests Log (Optional - Debugging)
Purpose

Store AI interactions for debugging and improvement.

Schema
CREATE TABLE ai_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID REFERENCES resumes(id) ON DELETE SET NULL,
    prompt TEXT,
    response JSONB,
    model TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
🔗 9. Relationships Between Tables
🧠 Entity Relationships

users → resumes

One user can have many resumes

resumes → analyses

One resume can have multiple analyses

resumes → job_matches

One resume can be matched with multiple jobs

resumes → resume_versions

One resume can have multiple versions

users → activity_logs

Tracks user actions

📊 Relationship Diagram (Conceptual)
users
  │
  ├── resumes
  │       ├── analyses
  │       ├── job_matches
  │       └── resume_versions
  │
  └── activity_logs
⚡ 10. Indexing (Performance Optimization)
CREATE INDEX idx_resumes_user_id ON resumes(user_id);
CREATE INDEX idx_analyses_resume_id ON analyses(resume_id);
CREATE INDEX idx_job_matches_resume_id ON job_matches(resume_id);
CREATE INDEX idx_activity_logs_user_id ON activity_logs(user_id);
🔐 11. Security Considerations (Supabase)

Use Row Level Security (RLS):

-- Example: Users can only access their own resumes
CREATE POLICY "Users can view their resumes"
ON resumes
FOR SELECT
USING (auth.uid() = user_id);
🚀 12. Example Data Flow
Step 1: User Uploads Resume

→ Insert into resumes

Step 2: AI Analysis

→ Insert into analyses

Step 3: Job Matching

→ Insert into job_matches

Step 4: Logging

→ Insert into activity_logs

🎯 Final Summary
Table	Purpose
users	Store user accounts
resumes	Store resume data
analyses	AI results
job_matches	Job comparison
resume_versions	Track improvements
activity_logs	Track usage
ai_logs	Debug AI interactions
🧠 Key Insight

👉 This schema is:

Normalized

Scalable

AI-ready (JSONB for flexibility)