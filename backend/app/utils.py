"""
Utility functions for the Scout backend
"""

def format_platform_name(platform: str) -> str:
    """Format platform name for display"""
    platform_map = {
        'Reddit': 'Reddit',
        'X': 'X (Twitter)',
        'Twitter': 'X (Twitter)',
        'LinkedIn': 'LinkedIn',
        'Facebook': 'Facebook',
        'YouTube': 'YouTube',
        'Other': 'Other'
    }
    return platform_map.get(platform, platform)

def calculate_engagement_score(post: dict) -> float:
    """
    Calculate an engagement score for a post
    This is a simplified version - in production, use ML models
    """
    score = 0.0
    text = post.get('text', '').lower()
    
    # Buyer intent keywords
    buyer_keywords = ['buy', 'purchase', 'looking for', 'need', 'want', 'recommend', 'best']
    if any(keyword in text for keyword in buyer_keywords):
        score += 0.3
    
    # Question keywords
    question_keywords = ['?', 'what', 'which', 'how', 'where', 'why']
    if any(keyword in text for keyword in question_keywords):
        score += 0.2
    
    # Urgency keywords
    urgency_keywords = ['urgent', 'asap', 'soon', 'immediately', 'now']
    if any(keyword in text for keyword in urgency_keywords):
        score += 0.2
    
    # Comparison keywords
    comparison_keywords = ['vs', 'versus', 'compare', 'better', 'difference']
    if any(keyword in text for keyword in comparison_keywords):
        score += 0.3
    
    return min(score, 1.0)

