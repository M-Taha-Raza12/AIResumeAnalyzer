import re
from collections import Counter

# Common English stopwords
STOPWORDS = set([
    "a", "an", "the", "and", "or", "but", "in", "on", "at", "to", "for",
    "of", "with", "by", "from", "is", "are", "was", "were", "be", "been",
    "being", "have", "has", "had", "do", "does", "did", "will", "would",
    "could", "should", "may", "might", "must", "shall", "can", "need",
    "it", "its", "this", "that", "these", "those", "i", "we", "you",
    "he", "she", "they", "me", "us", "him", "her", "them", "my", "our",
    "your", "his", "their", "not", "no", "nor", "as", "if", "then",
    "than", "so", "up", "out", "about", "into", "through", "during",
    "before", "after", "above", "below", "between", "under", "again",
    "further", "once", "here", "there", "when", "where", "why", "how",
    "all", "each", "every", "both", "few", "more", "most", "other",
    "some", "such", "only", "own", "same", "just", "also", "very",
    "well", "even", "back", "now", "new", "one", "two", "way", "who",
    "what", "which", "while", "work", "working", "using", "used", "etc",
    "including", "able", "across", "within", "along", "around", "per",
    "experience", "role", "position", "company", "team", "years", "year",
    "strong", "excellent", "good", "great", "best", "looking", "required",
    "preferred", "requirements", "responsibilities", "qualifications",
])


def extract_keywords(text: str) -> list:
    """Extract meaningful keywords from text."""
    words = re.findall(r'\b[a-zA-Z][a-zA-Z+#.]{1,}\b', text.lower())

    # Filter stopwords and short words
    keywords = [w for w in words if w not in STOPWORDS and len(w) > 2]

    # Count frequency
    counter = Counter(keywords)

    # Return unique keywords sorted by frequency
    return [word for word, _ in counter.most_common()]


def match_keywords(resume_text: str, job_description: str) -> dict:
    """Compare resume keywords against job description keywords."""
    job_keywords = extract_keywords(job_description)
    resume_keywords = set(extract_keywords(resume_text))

    if not job_keywords:
        return {
            "match_percentage": 0,
            "matched_keywords": [],
            "missing_keywords": [],
            "total_job_keywords": 0,
        }

    # Take top keywords from job description (most relevant)
    top_job_keywords = job_keywords[:50]
    unique_job_keywords = list(dict.fromkeys(top_job_keywords))  # preserve order, remove dupes

    matched = []
    missing = []

    for keyword in unique_job_keywords:
        if keyword in resume_keywords:
            matched.append(keyword)
        else:
            missing.append(keyword)

    total = len(unique_job_keywords)
    match_pct = round((len(matched) / total) * 100) if total > 0 else 0

    return {
        "match_percentage": match_pct,
        "matched_keywords": matched,
        "missing_keywords": missing[:20],  # Limit to top 20 missing
        "total_job_keywords": total,
    }
