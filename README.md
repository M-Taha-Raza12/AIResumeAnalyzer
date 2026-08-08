# AI Resume Analyzer

AI Resume Analyzer is a full-stack web app that helps users improve resumes with AI-powered analysis, job-description keyword matching, resume rewriting, and interview question generation.

## Tech Stack

- Frontend: React + Vite + React Router + Supabase Auth
- Backend: FastAPI + Python
- Database/Storage: Supabase (PostgreSQL + Storage)
- AI Provider: Groq API

## Project Structure

```text
backend/      FastAPI API, resume parsing, scoring, AI service integration
frontend/     React web app UI
database/     SQL migration and database notes
requirement/  Requirement documents
systemarchitecture/  Architecture notes
```

## Features

- Resume upload (`.pdf` and `.txt`)
- Resume parsing into structured sections
- AI resume analysis with improvement suggestions
- ATS-style keyword matching against job descriptions
- AI-powered resume rewriting
- Interview question generation based on resume
- Supabase integration for storage and activity logging

## Prerequisites

- Node.js 18+
- Python 3.10+
- Supabase project
- Groq API key

## Environment Variables

### Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and set values:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GROQ_API_KEY`
- `GROQ_MODEL_ID` (optional, default is set in code)

### Frontend (`frontend/.env`)

Copy `frontend/.env.example` to `frontend/.env` and set values:

- `VITE_API_BASE_URL` (example: `http://localhost:8000/api`)
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Local Development

### 1. Backend Setup

```bash
cd backend
python -m venv .venv
# Windows PowerShell
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend health check: `http://localhost:8000/health`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend dev URL: `http://localhost:5173`

## API Endpoints

Base URL: `/api`

- `POST /upload` - Upload and parse resume
- `POST /analyze` - Analyze resume text and return score/suggestions
- `POST /match` - Match resume against job description keywords
- `POST /rewrite` - Rewrite resume text using AI
- `POST /interview-questions` - Generate interview questions

## Build and Quality Checks

From `frontend/`:

```bash
npm run lint
npm run build
```

From `backend/`:

```bash
python -m compileall .
```

## Database

Use SQL from `database/migration.sql` to create required tables in Supabase.

## Security Notes Before Pushing

- Do not commit real `.env` files.
- Keep `SUPABASE_SERVICE_ROLE_KEY` private (backend only).
- Use `VITE_SUPABASE_ANON_KEY` on frontend, never service role key.

## Suggested GitHub Push Flow

```bash
git status
git add .
git commit -m "Prepare project for GitHub: docs, env templates, config cleanup"
git push origin <your-branch>
```

## Future Improvements

- Add automated backend tests (pytest)
- Add CI workflow for lint/build/test
- Add API schema docs to README
