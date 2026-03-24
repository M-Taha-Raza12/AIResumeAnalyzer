import os
import json
import httpx
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_MODEL_ID = os.getenv("GROQ_MODEL_ID", "llama-3.3-70b-versatile")
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"


async def call_groq(system_prompt: str, user_prompt: str) -> str:
    """Send a prompt to the Groq API and return the response text."""
    headers = {
        "Authorization": f"Bearer {GROQ_API_KEY}",
        "Content-Type": "application/json",
    }
    payload = {
        "model": GROQ_MODEL_ID,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
        "temperature": 0.5,
        "max_tokens": 4096,
    }
    async with httpx.AsyncClient(timeout=60.0) as client:
        response = await client.post(GROQ_API_URL, headers=headers, json=payload)
        response.raise_for_status()
        data = response.json()
        return data["choices"][0]["message"]["content"]


def _extract_json(text: str) -> dict:
    """Extract JSON from LLM response, handling markdown code blocks."""
    # Try to find JSON in code blocks
    import re
    json_match = re.search(r"```(?:json)?\s*\n?(.*?)\n?```", text, re.DOTALL)
    if json_match:
        text = json_match.group(1)
    # Try direct parse
    try:
        return json.loads(text.strip())
    except json.JSONDecodeError:
        # Try to find the first { ... } block
        start = text.find("{")
        end = text.rfind("}") + 1
        if start != -1 and end > start:
            try:
                return json.loads(text[start:end])
            except json.JSONDecodeError:
                pass
    return {}


async def analyze_resume(resume_text: str) -> dict:
    """Analyze a resume and return score + suggestions."""
    system_prompt = """You are an expert resume analyst and career coach. 
Analyze the resume provided and return a JSON response with the following structure:
{
    "score": <integer 0-100>,
    "category_scores": {
        "content_quality": <integer 0-100>,
        "structure": <integer 0-100>,
        "skills_presentation": <integer 0-100>,
        "ats_compatibility": <integer 0-100>
    },
    "suggestions": [
        {
            "category": "<string: content|structure|skills|formatting|impact>",
            "severity": "<string: critical|important|minor>",
            "suggestion": "<string: actionable improvement suggestion>"
        }
    ],
    "strengths": ["<string: things the resume does well>"],
    "missing_sections": ["<string: sections that are missing or weak>"],
    "summary": "<string: brief overall assessment>"
}
Return ONLY valid JSON, no markdown formatting or extra text."""

    user_prompt = f"Analyze this resume:\n\n{resume_text}"

    response = await call_groq(system_prompt, user_prompt)
    result = _extract_json(response)

    if not result:
        result = {
            "score": 50,
            "category_scores": {
                "content_quality": 50,
                "structure": 50,
                "skills_presentation": 50,
                "ats_compatibility": 50,
            },
            "suggestions": [
                {
                    "category": "content",
                    "severity": "important",
                    "suggestion": "Unable to fully analyze the resume. Please ensure the text is properly formatted.",
                }
            ],
            "strengths": [],
            "missing_sections": [],
            "summary": "Analysis could not be completed fully. Please try again.",
        }

    return result


async def rewrite_resume(resume_text: str, suggestions: list = None) -> dict:
    """Rewrite/improve resume content using AI."""
    system_prompt = """You are an expert resume writer. Improve the given resume content.
Return a JSON response with:
{
    "improved_text": "<string: the rewritten, improved resume content>",
    "changes_made": [
        {
            "original": "<string: original text snippet>",
            "improved": "<string: improved text snippet>",
            "reason": "<string: why this change was made>"
        }
    ],
    "improvement_summary": "<string: brief summary of all improvements>"
}
Focus on:
- Using strong action verbs
- Adding measurable achievements where possible
- Improving clarity and conciseness
- Making content ATS-friendly
Return ONLY valid JSON."""

    suggestions_text = ""
    if suggestions:
        suggestions_text = "\n\nPrevious analysis suggestions to address:\n" + "\n".join(
            [f"- {s}" if isinstance(s, str) else f"- {s.get('suggestion', '')}" for s in suggestions]
        )

    user_prompt = f"Improve this resume:{suggestions_text}\n\n{resume_text}"

    response = await call_groq(system_prompt, user_prompt)
    result = _extract_json(response)

    if not result:
        result = {
            "improved_text": resume_text,
            "changes_made": [],
            "improvement_summary": "Could not generate improvements. Please try again.",
        }

    return result


async def generate_interview_questions(resume_text: str) -> dict:
    """Generate mock interview questions based on resume."""
    system_prompt = """You are an expert interviewer. Based on the resume, generate relevant interview questions.
Return a JSON response:
{
    "questions": [
        {
            "question": "<string>",
            "category": "<string: technical|behavioral|situational|experience>",
            "difficulty": "<string: easy|medium|hard>",
            "sample_answer_tips": "<string: brief tips for answering>"
        }
    ]
}
Generate 8-10 questions. Return ONLY valid JSON."""

    user_prompt = f"Generate interview questions for this resume:\n\n{resume_text}"
    response = await call_groq(system_prompt, user_prompt)
    result = _extract_json(response)

    if not result:
        result = {"questions": []}

    return result
