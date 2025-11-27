/**
 * Test script for Node.js backend
 * Tests all endpoints to ensure they work correctly
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:8000';

async function testHealthEndpoint() {
  console.log('\n🧪 Testing Health Endpoint...');
  try {
    const response = await axios.get(`${BASE_URL}/api/health`);
    console.log('✅ Health Check:', response.data);
    return true;
  } catch (error) {
    console.error('❌ Health Check failed:', error.message);
    return false;
  }
}

async function testSearchEndpoint() {
  console.log('\n🧪 Testing Search Endpoint...');
  try {
    const response = await axios.post(
      `${BASE_URL}/api/scout/search`,
      { query: 'best project management tools' },
      { timeout: 35000 }
    );
    
    console.log('✅ Search succeeded!');
    console.log('   Total posts:', response.data.total_posts);
    console.log('   Strategies found:', response.data.strategies.length);
    
    if (response.data.strategies.length > 0) {
      const firstStrategy = response.data.strategies[0];
      console.log('\n   First Strategy:');
      console.log('   - Segment:', firstStrategy.buyer_segment);
      console.log('   - Post Count:', firstStrategy.post_count);
      console.log('   - Platforms:', firstStrategy.platforms.join(', '));
    }
    
    return true;
  } catch (error) {
    console.error('❌ Search failed:', error.response?.data || error.message);
    return false;
  }
}

async function runTests() {
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║       Scout Backend Test Suite (Node.js)              ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  
  const healthOk = await testHealthEndpoint();
  
  if (!healthOk) {
    console.log('\n❌ Backend is not running on port 8000');
    console.log('   Please start the backend first with: npm start');
    process.exit(1);
  }
  
  const searchOk = await testSearchEndpoint();
  
  console.log('\n╔════════════════════════════════════════════════════════╗');
  if (healthOk && searchOk) {
    console.log('║  ✅ All tests passed!                                  ║');
  } else {
    console.log('║  ❌ Some tests failed                                  ║');
  }
  console.log('╚════════════════════════════════════════════════════════╝\n');
}

runTests();

