def calculate_score(analysis_result: dict) -> int:
    """Calculate overall resume score from category scores."""
    category_scores = analysis_result.get("category_scores", {})

    if not category_scores:
        return analysis_result.get("score", 50)

    weights = {
        "content_quality": 0.35,
        "structure": 0.20,
        "skills_presentation": 0.25,
        "ats_compatibility": 0.20,
    }

    total = 0
    weight_sum = 0

    for category, weight in weights.items():
        score = category_scores.get(category, 50)
        total += score * weight
        weight_sum += weight

    if weight_sum > 0:
        return round(total / weight_sum)

    return 50
