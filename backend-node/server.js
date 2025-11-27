/**
 * Scout Micro Module Backend - Node.js/Express
 * Mirrors FastAPI implementation with exact same endpoints and logic
 */

const express = require('express');
const cors = require('cors');
const axios = require('axios');
const {
  SCOUT_EXA_API_KEY,
  EXA_API_BASE_URL,
  API_TITLE,
  PORT,
  ALLOWED_ORIGINS,
  EXA_DEFAULT_NUM_RESULTS,
  EXA_MAX_TEXT_CHARACTERS,
  EXA_REQUEST_TIMEOUT
} = require('./config');
const { detectPlatform } = require('./utils');

const app = express();

// Middleware
app.use(cors({
  origin: ALLOWED_ORIGINS,
  credentials: true
}));
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

/**
 * Analyze conversations and generate engagement strategies
 * Mirrors the Python analyze_conversations function exactly
 */
function analyzeConversations(posts) {
  const strategies = [];
  
  // Strategy 1: Product comparison seekers
  const comparisonPosts = posts.filter(p => {
    const text = (p.text || '').toLowerCase();
    return ['compare', 'vs', 'versus', 'better', 'difference', 'recommendation']
      .some(word => text.includes(word));
  });
  
  if (comparisonPosts.length > 0) {
    const platforms = [...new Set(comparisonPosts.map(p => detectPlatform(p.url)))];
    strategies.push({
      id: 'strategy-1',
      strategy: 'Buyers actively comparing products and seeking unbiased recommendations',
      buyer_segment: 'Comparison Seekers',
      opportunity: 'Provide detailed product comparisons with unbiased recommendations',
      post_count: comparisonPosts.length,
      platforms: platforms,
      expected_clicks: 9,
      traffic_reason: 'buyers research thoroughly before making purchase decisions',
      posts: comparisonPosts.slice(0, 7).map(p => ({
        url: p.url,
        title: p.title || '',
        text: p.text || '',
        platform: detectPlatform(p.url),
        author: p.author || null,
        published_date: p.published_date || null
      }))
    });
  }
  
  // Strategy 2: Budget-conscious buyers
  const budgetPosts = posts.filter(p => {
    const text = (p.text || '').toLowerCase();
    return ['budget', 'cheap', 'affordable', 'price', 'cost', 'deal', 'discount']
      .some(word => text.includes(word));
  });
  
  if (budgetPosts.length > 0) {
    const platforms = [...new Set(budgetPosts.map(p => detectPlatform(p.url)))];
    strategies.push({
      id: 'strategy-2',
      strategy: 'Budget-conscious buyers seeking value deals and ready to purchase',
      buyer_segment: 'Budget Buyers',
      opportunity: 'Share budget-friendly routine bundles with cost breakdowns',
      post_count: budgetPosts.length,
      platforms: platforms,
      expected_clicks: 9,
      traffic_reason: 'price-sensitive buyers evaluate every deal carefully',
      posts: budgetPosts.slice(0, 11).map(p => ({
        url: p.url,
        title: p.title || '',
        text: p.text || '',
        platform: detectPlatform(p.url),
        author: p.author || null,
        published_date: p.published_date || null
      }))
    });
  }
  
  // Strategy 3: Health-conscious buyers
  const healthPosts = posts.filter(p => {
    const text = (p.text || '').toLowerCase();
    return ['ingredient', 'safe', 'natural', 'organic', 'chemical', 'toxic', 'harmful']
      .some(word => text.includes(word));
  });
  
  if (healthPosts.length > 0) {
    const platforms = [...new Set(healthPosts.map(p => detectPlatform(p.url)))];
    strategies.push({
      id: 'strategy-3',
      strategy: 'Health-conscious buyers questioning ingredient safety and seeking education',
      buyer_segment: 'Health-Conscious Buyers',
      opportunity: 'Educate on ingredient safety with scientific evidence',
      post_count: healthPosts.length,
      platforms: platforms,
      expected_clicks: 9,
      traffic_reason: 'health-focused buyers verify ingredient claims extensively',
      posts: healthPosts.slice(0, 9).map(p => ({
        url: p.url,
        title: p.title || '',
        text: p.text || '',
        platform: detectPlatform(p.url),
        author: p.author || null,
        published_date: p.published_date || null
      }))
    });
  }
  
  // Strategy 4: Frustrated buyers (negative sentiment)
  const frustratedPosts = posts.filter(p => {
    const text = (p.text || '').toLowerCase();
    return ['breakout', 'irritation', 'rash', 'bad', 'terrible', 'awful', 'hate', 'disappointed']
      .some(word => text.includes(word));
  });
  
  if (frustratedPosts.length > 0) {
    const platforms = [...new Set(frustratedPosts.map(p => detectPlatform(p.url)))];
    strategies.push({
      id: 'strategy-4',
      strategy: 'Frustrated buyers experiencing breakouts from products',
      buyer_segment: 'Frustrated Buyers',
      opportunity: 'Offer gentle alternatives with proven results',
      post_count: frustratedPosts.length,
      platforms: platforms,
      expected_clicks: 9,
      traffic_reason: 'frustrated buyers actively search for immediate solutions',
      posts: frustratedPosts.slice(0, 15).map(p => ({
        url: p.url,
        title: p.title || '',
        text: p.text || '',
        platform: detectPlatform(p.url),
        author: p.author || null,
        published_date: p.published_date || null
      }))
    });
  }
  
  // If no specific strategies found, create a general one
  if (strategies.length === 0 && posts.length > 0) {
    const platforms = [...new Set(posts.map(p => detectPlatform(p.url)))];
    strategies.push({
      id: 'strategy-general',
      strategy: 'Active buyers discussing the topic',
      buyer_segment: 'General Buyers',
      opportunity: 'Engage with helpful information and product recommendations',
      post_count: posts.length,
      platforms: platforms,
      expected_clicks: 7,
      traffic_reason: 'buyers are actively researching and engaging',
      posts: posts.slice(0, 10).map(p => ({
        url: p.url,
        title: p.title || '',
        text: p.text || '',
        platform: detectPlatform(p.url),
        author: p.author || null,
        published_date: p.published_date || null
      }))
    });
  }
  
  return strategies;
}

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'scout-api'
  });
});

/**
 * Search for buyer conversations using Exa API and generate engagement strategies
 */
app.post('/api/scout/search', async (req, res) => {
  try {
    const { query } = req.body;
    
    if (!query) {
      return res.status(400).json({
        detail: 'Query parameter is required'
      });
    }
    
    console.log(`[Search] Query: "${query}"`);
    
    // Call Exa API to search for conversations
    const exaResponse = await axios.post(
      EXA_API_BASE_URL,
      {
        query: query,
        type: 'neural',
        use_autoprompt: true,
        num_results: EXA_DEFAULT_NUM_RESULTS,
        contents: {
          text: {
            max_characters: EXA_MAX_TEXT_CHARACTERS
          }
        }
      },
      {
        headers: {
          'x-api-key': SCOUT_EXA_API_KEY,
          'Content-Type': 'application/json'
        },
        timeout: EXA_REQUEST_TIMEOUT
      }
    );
    
    const exaData = exaResponse.data;
    
    // Transform Exa results to our post format
    const posts = (exaData.results || []).map(result => ({
      url: result.url || '',
      title: result.title || '',
      text: result.text || '',
      author: result.author || '',
      published_date: result.published_date || ''
    }));
    
    console.log(`[Search] Found ${posts.length} posts`);
    
    // Analyze conversations and generate strategies
    const strategies = analyzeConversations(posts);
    
    console.log(`[Search] Generated ${strategies.length} strategies`);
    
    res.json({
      strategies: strategies,
      total_posts: posts.length
    });
    
  } catch (error) {
    console.error('[Error] Search failed:', error.message);
    
    if (error.code === 'ECONNABORTED') {
      return res.status(504).json({
        detail: 'Request timeout'
      });
    }
    
    if (error.response) {
      // Exa API error
      return res.status(error.response.status).json({
        detail: `Exa API error: ${error.response.statusText}`
      });
    }
    
    res.status(500).json({
      detail: `Internal server error: ${error.message}`
    });
  }
});

/**
 * Get detailed information about a specific engagement strategy
 */
app.get('/api/scout/strategies/:strategy_id', (req, res) => {
  const { strategy_id } = req.params;
  // TODO: Implement strategy details retrieval from database
  res.json({
    strategy_id: strategy_id,
    details: 'Not implemented yet'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('[Error]', err);
  res.status(500).json({
    detail: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║          Scout Micro Module Backend - Node.js         ║');
  console.log('╠════════════════════════════════════════════════════════╣');
  console.log(`║  Service: ${API_TITLE.padEnd(43)} ║`);
  console.log(`║  Port:    ${PORT.toString().padEnd(43)} ║`);
  console.log(`║  Status:  Server is running!${' '.repeat(26)} ║`);
  console.log('╠════════════════════════════════════════════════════════╣');
  console.log('║  Endpoints:                                            ║');
  console.log(`║    GET  /api/health${' '.repeat(32)} ║`);
  console.log(`║    POST /api/scout/search${' '.repeat(26)} ║`);
  console.log(`║    GET  /api/scout/strategies/:id${' '.repeat(18)} ║`);
  console.log('╚════════════════════════════════════════════════════════╝');
  console.log('');
});

module.exports = app;

