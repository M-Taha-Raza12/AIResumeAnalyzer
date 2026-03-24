📄 System_Architecture.md
# 🚀 AI Resume Analyzer — System Architecture

## 🧩 1. Overview

This system is an AI-powered Resume Analyzer that evaluates resumes, provides feedback, scores them, and optimizes them for job descriptions.

### 🏗️ Tech Stack
- **Frontend:** React (Vite / Next.js)
- **Backend:** FastAPI (Python)
- **Database & Auth:** Supabase (PostgreSQL + Storage + Auth)
- **AI Engine:** Groq (LLM API)
- **File Processing:** pdfplumber / PyPDF

---

## 🧱 2. High-Level Architecture


[ User (Browser) ]
↓
React Frontend
↓
FastAPI Backend (API Layer)
↓
┌───────────────┬───────────────┬───────────────┐
│ Resume Parser │ AI Engine │ Keyword Match │
└───────────────┴───────────────┴───────────────┘
↓
Supabase (DB + Storage + Auth)
↓
Groq API (LLM Processing)


---

## 🎨 3. Frontend (React)

### 🔹 Responsibilities
- User interaction
- File upload
- Display analysis results

### 🔹 Core Components

#### 📄 Upload Component
- Upload resume (PDF/DOCX)
- Input job description

#### 📊 Dashboard
- Resume score display
- Match percentage

#### 💡 Suggestions Panel
- List of AI-generated improvements

#### 🧾 Resume Viewer
- Display parsed resume

---

### 🔹 API Communication
- Uses `fetch` or `axios`
- Communicates with FastAPI backend via REST APIs

---

## ⚙️ 4. Backend (FastAPI)

### 🔹 Responsibilities
- Handle API requests
- Process resume files
- Interact with Groq API
- Perform analysis and scoring
- Store/retrieve data from Supabase

---

### 🔹 Core Modules


backend/
│
├── main.py
├── api/
│ ├── routes.py
│
├── services/
│ ├── parser.py
│ ├── ai_service.py
│ ├── scoring.py
│ ├── keyword_matcher.py
│
├── models/
├── database/
│ ├── supabase_client.py
│
└── utils/


---

### 🔹 API Endpoints

#### 📄 POST `/upload`
- Upload resume file
- Store file in Supabase Storage
- Extract text

**Response:**

{
"resume_text": "...",
"resume_id": "uuid"
}


---

#### 🧠 POST `/analyze`
- Input: resume_text

**Processing:**
- Send to Groq API
- Generate:
  - Suggestions
  - Score

**Response:**

{
"score": 72,
"suggestions": [...]
}


---

#### 🔍 POST `/match`
- Input:
  - resume_text
  - job_description

**Response:**

{
"match_percentage": 65,
"missing_keywords": [...]
}


---

#### ✍️ POST `/rewrite` (optional)
- Improve resume content

---

## 🗄️ 5. Supabase (Database + Storage + Auth)

### 🔹 Responsibilities
- Store resumes
- Store analysis results
- Handle authentication
- Store uploaded files

---

### 🔹 Database Schema

#### 📄 Table: resumes

id (uuid)
user_id (uuid)
file_url (text)
original_text (text)
parsed_data (jsonb)
created_at (timestamp)


---

#### 📊 Table: analyses

id (uuid)
resume_id (uuid)
score (int)
suggestions (jsonb)
match_percentage (int)
missing_keywords (jsonb)
created_at (timestamp)


---

### 🔹 Storage
- Store uploaded resumes (PDFs)
- Generate public/private URLs

---

### 🔹 Auth (Optional)
- User login/signup
- Associate resumes with users

---

## 🤖 6. AI Layer (Groq)

### 🔹 Responsibilities
- Resume analysis
- Feedback generation
- Scoring
- Content rewriting

---

### 🔹 Workflow

1. Backend sends prompt to Groq API
2. Groq processes using LLM
3. Returns structured JSON response

---

### 🔹 Example Prompt (Simplified)


Analyze the following resume:

[RESUME TEXT]

Return:

Score (0-100)

Suggestions

Missing elements


---

### 🔹 Expected Response


{
"score": 72,
"suggestions": [
"Add measurable achievements",
"Include technical skills section"
]
}


---

## 🔍 7. Keyword Matching Engine

### 🔹 Responsibilities
- Extract keywords from job description
- Compare with resume

---

### 🔹 Processing Steps
1. Tokenize job description
2. Remove stopwords
3. Extract important keywords
4. Compare with resume text

---

### 🔹 Output
- Match percentage
- Missing keywords

---

## 🔄 8. End-to-End Data Flow

### Step 1: Upload Resume
- User uploads file via React
- File sent to `/upload`
- Stored in Supabase Storage
- Text extracted

---

### Step 2: Analyze Resume
- Frontend sends resume_text → `/analyze`
- Backend calls Groq API
- Receives suggestions + score

---

### Step 3: Keyword Matching
- Frontend sends job description → `/match`
- Backend computes match %

---

### Step 4: Store Results
- Save analysis in Supabase DB

---

### Step 5: Display Results
- Frontend shows:
  - Score
  - Suggestions
  - Match %

---

## 🔐 9. Security Considerations

- Validate file types (PDF/DOCX only)
- Limit file size
- Use Supabase Auth for user data protection
- Store API keys securely (env variables)

---

## ⚡ 10. Performance Optimization

- Use async FastAPI endpoints
- Cache AI responses (optional)
- Optimize parsing for large files
- Use background tasks for heavy processing

---

## 🚀 11. Future Scalability

- Move to microservices architecture
- Add queue system (Celery / Redis)
- Real-time updates (WebSockets)
- Multi-language resume support

---

## 🎯 Final Summary

| Component        | Role |
|----------------|------|
| React Frontend | UI & User Interaction |
| FastAPI Backend | Business Logic & APIs |
| Supabase       | Database, Auth, Storage |
| Groq API       | AI Processing |
| Parser Engine  | Extract Resume Data |

---

## 🧠 Key Insight

👉 This system is **AI-first architecture**, where:
- Backend orchestrates logic
- AI (Groq) drives intelligence
- Supabase manages persistence

---

## 🏁 Conclusion

This architecture ensures:
- Scalability
- Fast development (ideal for hackathons)
- Real-world usability
- Clean separation of concerns