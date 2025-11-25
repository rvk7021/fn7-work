"""
Configuration settings for Scout Micro Module Backend
"""
import os
from dotenv import load_dotenv

load_dotenv()

# Exa API Configuration
# Scout Micro Module Exa API Key for conversation search
SCOUT_EXA_API_KEY = os.getenv("SCOUT_EXA_API_KEY", "676a6de9-ca8f-4b69-bc9b-f19f319ce99b")
EXA_API_BASE_URL = "https://api.exa.ai/search"

# API Configuration
API_TITLE = "Scout Micro Module API"
API_VERSION = "1.0.0"

# CORS Configuration
ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001"
]

# Exa API Request Settings
EXA_DEFAULT_NUM_RESULTS = 50
EXA_MAX_TEXT_CHARACTERS = 500
EXA_REQUEST_TIMEOUT = 30.0

