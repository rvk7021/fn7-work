/**
 * Utility functions for the Scout backend
 */

/**
 * Format platform name for display
 */
function formatPlatformName(platform) {
  const platformMap = {
    'Reddit': 'Reddit',
    'X': 'X (Twitter)',
    'Twitter': 'X (Twitter)',
    'LinkedIn': 'LinkedIn',
    'Facebook': 'Facebook',
    'YouTube': 'YouTube',
    'Other': 'Other'
  };
  return platformMap[platform] || platform;
}

/**
 * Calculate an engagement score for a post
 * This is a simplified version - in production, use ML models
 */
function calculateEngagementScore(post) {
  let score = 0.0;
  const text = (post.text || '').toLowerCase();
  
  // Buyer intent keywords
  const buyerKeywords = ['buy', 'purchase', 'looking for', 'need', 'want', 'recommend', 'best'];
  if (buyerKeywords.some(keyword => text.includes(keyword))) {
    score += 0.3;
  }
  
  // Question keywords
  const questionKeywords = ['?', 'what', 'which', 'how', 'where', 'why'];
  if (questionKeywords.some(keyword => text.includes(keyword))) {
    score += 0.2;
  }
  
  // Urgency keywords
  const urgencyKeywords = ['urgent', 'asap', 'soon', 'immediately', 'now'];
  if (urgencyKeywords.some(keyword => text.includes(keyword))) {
    score += 0.2;
  }
  
  // Comparison keywords
  const comparisonKeywords = ['vs', 'versus', 'compare', 'better', 'difference'];
  if (comparisonKeywords.some(keyword => text.includes(keyword))) {
    score += 0.3;
  }
  
  return Math.min(score, 1.0);
}

/**
 * Detect platform from URL
 */
function detectPlatform(url) {
  const urlLower = url.toLowerCase();
  if (urlLower.includes('reddit.com')) {
    return 'Reddit';
  } else if (urlLower.includes('twitter.com') || urlLower.includes('x.com')) {
    return 'X';
  } else if (urlLower.includes('linkedin.com')) {
    return 'LinkedIn';
  } else if (urlLower.includes('facebook.com')) {
    return 'Facebook';
  } else if (urlLower.includes('youtube.com') || urlLower.includes('youtu.be')) {
    return 'YouTube';
  } else {
    return 'Other';
  }
}

module.exports = {
  formatPlatformName,
  calculateEngagementScore,
  detectPlatform
};

