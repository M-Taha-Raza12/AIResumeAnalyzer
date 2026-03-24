# 🚀 AI Resume Analyzer — MVP Functional Requirements

## 🟢 Scope
This document defines the core (MUST) features required to build a functional MVP of the AI Resume Analyzer.

---

## 1. 📄 Resume Upload & Parsing

### User Actions
- User uploads a resume (PDF / TXT)
- User clicks "Analyze Resume"

### System Behavior
- System accepts file input
- Validates file type and size
- Extracts text from the document

### Data Processing
- Parse resume into structured sections:
  - Contact Information
  - Education
  - Experience
  - Skills
  - Projects

### Expected Output
- Structured JSON representation of resume
- Display extracted content in UI

---

## 2. 🧠 AI Analysis Engine

### User Actions
- User submits resume for analysis

### System Behavior
- Send parsed resume text to AI model
- Analyze:
  - Clarity
  - Structure
  - Content quality

### Data Processing
- Identify:
  - Weak sentences
  - Missing sections
  - Poor formatting

### Expected Output
- List of feedback points:
  - “Use bullet points instead of paragraphs”
  - “Add measurable achievements”

---

## 3. 📊 Resume Scoring System

### User Actions
- Triggered automatically after analysis

### System Behavior
- Calculate score (0–100)

### Data Processing
- Evaluate:
  - Content quality
  - Structure
  - Skills presence
- Aggregate into final score

### Expected Output
- Display:
  - Total score (e.g., 72/100)

---

## 4. 🔍 Keyword Matching

### User Actions
- User pastes job description (optional)

### System Behavior
- Compare resume text with job description

### Data Processing
- Extract keywords from job description
- Match against resume content

### Expected Output
- Match percentage (e.g., 65%)
- Missing keywords list

---

## 5. 💡 Suggestions Panel

### User Actions
- View suggestions after analysis

### System Behavior
- Display actionable improvements

### Data Processing
- Convert AI feedback into structured suggestions

### Expected Output
- Suggestions list:
  - Add technical skills section
  - Use action verbs
  - Include metrics