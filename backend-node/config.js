/**
 * Configuration settings for Scout Micro Module Backend
 */
require('dotenv').config();

// Exa API Configuration
// Scout Micro Module Exa API Key for conversation search
const SCOUT_EXA_API_KEY = process.env.SCOUT_EXA_API_KEY || '676a6de9-ca8f-4b69-bc9b-f19f319ce99b';
const EXA_API_BASE_URL = 'https://api.exa.ai/search';

// API Configuration
const API_TITLE = 'Scout Micro Module API';
const API_VERSION = '1.0.0';
const PORT = process.env.PORT || 8000;

// CORS Configuration
const ALLOWED_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:3001'
];

// Exa API Request Settings
const EXA_DEFAULT_NUM_RESULTS = 50;
const EXA_MAX_TEXT_CHARACTERS = 500;
const EXA_REQUEST_TIMEOUT = 30000; // milliseconds

module.exports = {
  SCOUT_EXA_API_KEY,
  EXA_API_BASE_URL,
  API_TITLE,
  API_VERSION,
  PORT,
  ALLOWED_ORIGINS,
  EXA_DEFAULT_NUM_RESULTS,
  EXA_MAX_TEXT_CHARACTERS,
  EXA_REQUEST_TIMEOUT
};

