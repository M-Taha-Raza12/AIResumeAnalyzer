import pdfplumber
import io
import json
import re


def extract_text_from_pdf(file_bytes: bytes) -> str:
    """Extract text content from a PDF file."""
    text = ""
    with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    return text.strip()


def extract_text_from_txt(file_bytes: bytes) -> str:
    """Extract text content from a TXT file."""
    return file_bytes.decode("utf-8", errors="ignore").strip()


def parse_resume_text(text: str) -> dict:
    """Parse raw resume text into structured sections using heuristics."""
    sections = {
        "contact": "",
        "education": "",
        "experience": "",
        "skills": "",
        "projects": "",
        "summary": "",
        "certifications": "",
        "other": ""
    }

    section_patterns = {
        "education": r"(?i)(education|academic|qualification|degree)",
        "experience": r"(?i)(experience|employment|work\s*history|professional)",
        "skills": r"(?i)(skills|technical\s*skills|competencies|technologies)",
        "projects": r"(?i)(projects|portfolio|personal\s*projects)",
        "summary": r"(?i)(summary|objective|profile|about\s*me)",
        "certifications": r"(?i)(certifications?|licenses?|awards?|achievements?)",
    }

    lines = text.split("\n")
    current_section = "contact"

    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue

        matched = False
        for section_name, pattern in section_patterns.items():
            if re.search(pattern, stripped) and len(stripped) < 60:
                current_section = section_name
                matched = True
                break

        if not matched:
            sections[current_section] += stripped + "\n"

    # Clean up
    for key in sections:
        sections[key] = sections[key].strip()

    return sections
