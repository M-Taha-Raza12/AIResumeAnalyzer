import uuid
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import Optional

from services.parser import extract_text_from_pdf, extract_text_from_txt, parse_resume_text
from services.ai_service import analyze_resume, rewrite_resume, generate_interview_questions
from services.scoring import calculate_score
from services.keyword_matcher import match_keywords
from database.supabase_client import get_supabase

router = APIRouter()


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    user_id: Optional[str] = Form(None),
):
    """Upload a resume file, extract text, parse it, and store in Supabase."""
    # Validate file type
    allowed_types = [
        "application/pdf",
        "text/plain",
    ]
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type: {file.content_type}. Only PDF and TXT are allowed.",
        )

    # Read file
    file_bytes = await file.read()

    # Validate size (max 10 MB)
    if len(file_bytes) > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large. Maximum size is 10 MB.")

    # Extract text
    if file.content_type == "application/pdf":
        resume_text = extract_text_from_pdf(file_bytes)
    else:
        resume_text = extract_text_from_txt(file_bytes)

    if not resume_text or len(resume_text.strip()) < 50:
        raise HTTPException(
            status_code=400,
            detail="Could not extract enough text from the file. Please upload a valid resume.",
        )

    # Parse into sections
    parsed_data = parse_resume_text(resume_text)

    # Store in Supabase
    supabase = get_supabase()
    resume_id = str(uuid.uuid4())

    # Upload file to storage
    file_path = f"resumes/{resume_id}/{file.filename}"
    try:
        supabase.storage.from_("resumes").upload(file_path, file_bytes)
        file_url = f"{supabase.supabase_url}/storage/v1/object/public/resumes/{file_path}"
    except Exception:
        file_url = ""

    # Insert into database
    try:
        supabase.table("resumes").insert({
            "id": resume_id,
            "user_id": user_id if user_id else None,
            "file_url": file_url,
            "original_text": resume_text,
            "parsed_data": parsed_data,
        }).execute()
    except Exception as e:
        print(f"Database insert error: {e}")

    # Log activity
    try:
        supabase.table("activity_logs").insert({
            "user_id": user_id if user_id else None,
            "action_type": "UPLOAD_RESUME",
            "metadata": {"resume_id": resume_id, "filename": file.filename},
        }).execute()
    except Exception:
        pass

    return {
        "resume_id": resume_id,
        "resume_text": resume_text,
        "parsed_data": parsed_data,
        "file_url": file_url,
    }


@router.post("/analyze")
async def analyze(
    resume_id: str = Form(None),
    resume_text: str = Form(...),
    user_id: Optional[str] = Form(None),
):
    """Analyze a resume using AI and return score + suggestions."""
    if not resume_text or len(resume_text.strip()) < 50:
        raise HTTPException(status_code=400, detail="Resume text is too short for analysis.")

    # Run AI analysis
    analysis = await analyze_resume(resume_text)

    # Compute weighted score
    score = calculate_score(analysis)
    analysis["score"] = score

    # Store in Supabase
    supabase = get_supabase()
    try:
        supabase.table("analyses").insert({
            "resume_id": resume_id,
            "score": score,
            "suggestions": analysis.get("suggestions", []),
        }).execute()
    except Exception as e:
        print(f"Database insert error: {e}")

    # Log activity
    try:
        supabase.table("activity_logs").insert({
            "user_id": user_id if user_id else None,
            "action_type": "ANALYZE_RESUME",
            "metadata": {"resume_id": resume_id, "score": score},
        }).execute()
    except Exception:
        pass

    return analysis


@router.post("/match")
async def match_job(
    resume_text: str = Form(...),
    job_description: str = Form(...),
    resume_id: Optional[str] = Form(None),
    user_id: Optional[str] = Form(None),
):
    """Match resume against a job description."""
    if not job_description or len(job_description.strip()) < 20:
        raise HTTPException(status_code=400, detail="Job description is too short.")

    result = match_keywords(resume_text, job_description)

    # Store in Supabase
    supabase = get_supabase()
    try:
        supabase.table("job_matches").insert({
            "resume_id": resume_id,
            "job_description": job_description,
            "match_percentage": result["match_percentage"],
            "missing_keywords": result["missing_keywords"],
        }).execute()
    except Exception as e:
        print(f"Database insert error: {e}")

    # Log activity
    try:
        supabase.table("activity_logs").insert({
            "user_id": user_id if user_id else None,
            "action_type": "MATCH_JOB",
            "metadata": {"resume_id": resume_id, "match_percentage": result["match_percentage"]},
        }).execute()
    except Exception:
        pass

    return result


@router.post("/rewrite")
async def rewrite(
    resume_text: str = Form(...),
    resume_id: Optional[str] = Form(None),
    user_id: Optional[str] = Form(None),
):
    """Rewrite/improve resume content using AI."""
    if not resume_text or len(resume_text.strip()) < 50:
        raise HTTPException(status_code=400, detail="Resume text is too short.")

    result = await rewrite_resume(resume_text)

    # Store version in Supabase
    supabase = get_supabase()
    try:
        # Get next version number
        existing = supabase.table("resume_versions").select("version_number").eq(
            "resume_id", resume_id
        ).order("version_number", desc=True).limit(1).execute()

        version_num = 1
        if existing.data:
            version_num = existing.data[0]["version_number"] + 1

        supabase.table("resume_versions").insert({
            "resume_id": resume_id,
            "version_number": version_num,
            "content": result.get("improved_text", ""),
        }).execute()
    except Exception as e:
        print(f"Database insert error: {e}")

    # Log activity
    try:
        supabase.table("activity_logs").insert({
            "user_id": user_id if user_id else None,
            "action_type": "REWRITE_RESUME",
            "metadata": {"resume_id": resume_id},
        }).execute()
    except Exception:
        pass

    return result


@router.post("/interview-questions")
async def interview_questions(
    resume_text: str = Form(...),
):
    """Generate mock interview questions based on resume."""
    if not resume_text or len(resume_text.strip()) < 50:
        raise HTTPException(status_code=400, detail="Resume text is too short.")

    result = await generate_interview_questions(resume_text)
    return result
