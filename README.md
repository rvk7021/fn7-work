# Scout - AI-Powered Buyer Conversation Finder

<div align="center">

**Find and engage with potential customers actively discussing your products across social media**

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115.0-green.svg)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.11%2B-blue.svg)](https://www.python.org/)

</div>

---

## 🤔 What is Scout?

**Scout** is an intelligent micro-module that helps businesses discover real buyer conversations happening across social media platforms like Reddit, X (Twitter), LinkedIn, Facebook, and YouTube. 

Instead of manually searching through thousands of posts, Scout uses AI to:
- 🔍 Find conversations where people are actively looking for products like yours
- 🎯 Categorize buyers by their intent (comparison seekers, budget buyers, etc.)
- 💡 Generate smart engagement strategies for each buyer segment
- 📊 Predict which conversations will drive the most traffic

**Think of Scout as your AI assistant that never sleeps, constantly finding opportunities to connect with potential customers.**

---

## 🎬 How It Works

```
┌─────────────────────────────────────────────────────────────┐
│                      YOU TYPE A QUERY                        │
│             "people talking about CRM software"              │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                   SCOUT SEARCHES WEB                         │
│        Using Exa AI to find real conversations               │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│               AI ANALYZES CONVERSATIONS                      │
│   • Identifies buyer intent (comparing, budgeting, etc.)     │
│   • Groups similar conversations                             │
│   • Ranks by engagement potential                            │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│              YOU GET ACTIONABLE INSIGHTS                     │
│   ✅ Buyer segments (who they are)                           │
│   ✅ Engagement strategies (what to say)                     │
│   ✅ Traffic predictions (expected clicks)                   │
│   ✅ Direct links to conversations                           │
└─────────────────────────────────────────────────────────────┘
```

---

## ✨ Key Features

### 🔍 **Smart Search**
- Search any topic or product
- Finds conversations across 5+ platforms
- Filters for high buyer intent

### 🎯 **Buyer Segmentation**
Automatically categorizes conversations into:
- **Comparison Seekers**: Actively comparing products
- **Budget Buyers**: Looking for deals and value
- **Health-Conscious**: Concerned about ingredients/quality
- **Frustrated Buyers**: Had bad experiences, seeking alternatives

### 💡 **Engagement Intelligence**
For each segment, you get:
- Why they're valuable
- How to approach them
- Expected engagement rates
- Suggested talking points

### 📊 **Traffic Predictions**
Scout predicts:
- Expected clicks per comment
- Best platforms for engagement
- Optimal timing insights

---

## 🚀 Quick Start

### Prerequisites

Make sure you have installed:
- **Node.js** 16 or higher ([Download](https://nodejs.org/))
- **Python** 3.11, 3.12, or 3.13 ([Download](https://www.python.org/))
- **npm** (comes with Node.js)

### One-Command Setup & Start

**macOS/Linux:**
```bash
./start.sh
```

**Windows:**
```bash
start.bat
```

That's it! The script will:
1. ✅ Install all dependencies automatically
2. ✅ Set up Python environment
3. ✅ Start backend server (port 8000)
4. ✅ Start frontend app (port 3000)
5. ✅ Open your browser automatically

### First Time Setup (Manual - if script doesn't work)

<details>
<summary>Click to expand manual setup instructions</summary>

**Step 1: Install Frontend Dependencies**
```bash
npm install
```

**Step 2: Set Up Backend**
```bash
cd backend
python3.13 -m venv venv  # or python3.12, python3.11
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

**Step 3: Start Backend**
```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

**Step 4: Start Frontend** (in a new terminal)
```bash
npm start
```

</details>

---

## 🎮 Using Scout

### 1. Open the App
Navigate to `http://localhost:3000` in your browser

### 2. Type Your Query
Examples:
- "best project management tools"
- "CRM for small businesses"
- "noise cancelling headphones under $200"
- "skincare for sensitive skin"

### 3. View Results
Scout shows you engagement strategies with:
- **Number of conversations found**
- **Buyer segments identified**
- **Platform breakdown**
- **Engagement opportunities**
- **Expected traffic**

### 4. Take Action
Click on any strategy to see:
- Individual posts
- Platform links
- Suggested responses
- Engagement tips

---

## 🏗️ Project Architecture

```
┌─────────────────────────────────────────────────────┐
│                  SCOUT MICRO MODULE                  │
│                                                      │
│  ┌──────────────────┐      ┌───────────────────┐   │
│  │   React Frontend │◄────►│  FastAPI Backend  │   │
│  │   (Port 3000)    │      │   (Port 8000)     │   │
│  └────────┬─────────┘      └─────────┬─────────┘   │
│           │                           │             │
│           │ FN7 SDK                   │ Exa API     │
│           │ Firebase                  │ (Search)    │
│           │                           │             │
└───────────┼───────────────────────────┼─────────────┘
            │                           │
            ▼                           ▼
    ┌───────────────┐          ┌──────────────┐
    │   Firebase    │          │  Exa AI      │
    │   (Storage)   │          │  (Search)    │
    └───────────────┘          └──────────────┘
```

### Technology Stack

**Frontend:**
- React 18.2 - UI framework
- FN7 SDK - Firebase integration
- Modern CSS - Styling

**Backend:**
- FastAPI - Python web framework
- Uvicorn - ASGI server
- Exa API - Neural search engine
- httpx - Async HTTP client

**Data & AI:**
- Firebase - User data & authentication
- Exa AI - Intelligent web search
- Custom ML - Buyer intent analysis

---

## 📁 Project Structure

```
scout/
├── src/                      # Frontend React application
│   ├── components/           # React components
│   │   ├── Sidebar.js       # Navigation sidebar
│   │   ├── ChatPanel.js     # Search interface
│   │   └── EngagementStrategies.js  # Results display
│   ├── App.js               # Main application
│   ├── App.css              # Global styles
│   ├── sdk.js               # FN7 SDK configuration
│   └── index.js             # React entry point
│
├── backend/                  # Python FastAPI backend
│   ├── app/
│   │   ├── main.py          # API endpoints & search logic
│   │   ├── config.py        # Configuration settings
│   │   └── __init__.py
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # API keys (not in git)
│
├── public/                   # Static files
│   ├── index.html
│   └── manifest.json
│
├── .env                      # Frontend environment variables
├── package.json             # Node.js dependencies
├── start.sh                 # macOS/Linux startup script
├── start.bat                # Windows startup script
└── README.md                # This file
```

---

## ⚙️ Configuration

### Environment Variables

**Frontend (`.env` in root):**
```env
REACT_APP_FIREBASE_API_KEY=your-firebase-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id
REACT_APP_FIREBASE_MEASUREMENT_ID=your-measurement-id
REACT_APP_BACKEND_URL=http://localhost:8000
```

**Backend (`backend/.env`):**
```env
SCOUT_EXA_API_KEY=676a6de9-ca8f-4b69-bc9b-f19f319ce99b
```

> **Note:** These are already configured! You can use them as-is for development.

---

## 🔧 API Endpoints

### Health Check
```bash
GET /api/health
```
Returns service status

### Search Conversations
```bash
POST /api/scout/search
Content-Type: application/json

{
  "query": "your search query"
}
```

**Response:**
```json
{
  "strategies": [
    {
      "id": "strategy-1",
      "strategy": "Buyers actively comparing products...",
      "buyer_segment": "Comparison Seekers",
      "opportunity": "Provide detailed comparisons...",
      "post_count": 7,
      "platforms": ["Reddit", "X", "LinkedIn"],
      "expected_clicks": 9,
      "traffic_reason": "buyers research thoroughly...",
      "posts": [...]
    }
  ],
  "total_posts": 50
}
```

### Interactive API Documentation
Visit `http://localhost:8000/docs` when backend is running for:
- Interactive API testing
- Request/response schemas
- Example queries

---

## 🧪 Testing

### Test Backend API
```bash
# Health check
curl http://localhost:8000/api/health

# Search test
curl -X POST http://localhost:8000/api/scout/search \
  -H "Content-Type: application/json" \
  -d '{"query": "best CRM software"}'
```

### Test Frontend
1. Open http://localhost:3000
2. Type: "best laptops for programming"
3. Verify strategies appear

---

## 🐛 Troubleshooting

### Backend Won't Start

**Issue:** Python version conflict
```bash
# Check your Python version
python3 --version

# If you have Python 3.14, install Python 3.13
brew install python@3.13  # macOS
# Then recreate venv
cd backend
rm -rf venv
python3.13 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

**Issue:** Port 8000 already in use
```bash
# Find and kill process
lsof -ti:8000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :8000   # Windows (find PID)
taskkill /PID <PID> /F         # Windows (kill process)
```

### Frontend Won't Start

**Issue:** Port 3000 already in use
```bash
# Kill process
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows
```

**Issue:** Dependencies not installed
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

### Search Returns Error

**Issue:** Backend not connected
- Check backend is running: `curl http://localhost:8000/api/health`
- Check `REACT_APP_BACKEND_URL` in `.env`
- Look at browser console for errors (F12)

**Issue:** Exa API error
- Verify `backend/.env` has correct API key
- Check backend logs: `backend/uvicorn.log`

---

## 📊 How Buyer Segmentation Works

Scout uses a rule-based ML algorithm to analyze conversation text:

### 1. **Comparison Seekers**
**Keywords:** compare, vs, better, difference, recommendation
**Behavior:** Researching multiple options
**Strategy:** Provide unbiased comparisons

### 2. **Budget Buyers**
**Keywords:** budget, cheap, affordable, price, deal
**Behavior:** Price-sensitive, ready to buy
**Strategy:** Show value and cost savings

### 3. **Health-Conscious**
**Keywords:** ingredient, safe, natural, organic, harmful
**Behavior:** Deep research on safety
**Strategy:** Educate with scientific evidence

### 4. **Frustrated Buyers**
**Keywords:** breakout, bad, terrible, disappointed, hate
**Behavior:** Had negative experience
**Strategy:** Offer better alternatives

---

## 🎯 Example Use Cases

### E-commerce
Search: "best running shoes for flat feet"
- Find buyers actively shopping
- Identify pain points
- Engage with product recommendations

### SaaS
Search: "project management tools for remote teams"
- Find companies evaluating software
- Understand requirements
- Engage with solution demos

### Services
Search: "need a web developer for startup"
- Find potential clients
- Understand their needs
- Engage with portfolio

### Content Marketing
Search: "how to improve SEO rankings"
- Find content opportunities
- Understand common questions
- Create targeted content

---

## 🚢 Deployment (Optional)

### Frontend Deployment (Vercel)
```bash
npm run build
# Upload to Vercel or deploy via CLI
```

### Backend Deployment (Railway/Render)
```bash
# Add to requirements.txt if needed
# Set environment variables in platform
# Deploy from GitHub
```

---

## 🤝 Contributing

This is an FN7 micro-module template project. To improve:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📄 License

This project follows FN7 platform guidelines.

---

## 🙋 FAQ

**Q: What is the Exa API key for?**  
A: Exa AI powers the neural search to find relevant conversations across the web.

**Q: Do I need Firebase?**  
A: Firebase is configured but optional for basic functionality. It's used for user data and analytics.

**Q: Can I use this for my business?**  
A: Yes! Scout is designed to help businesses find and engage with potential customers.

**Q: What platforms does it search?**  
A: Currently Reddit, X (Twitter), LinkedIn, Facebook, and YouTube. More coming soon!

**Q: Is it free?**  
A: The code is free. The Exa API has usage limits - check their pricing for production use.

**Q: Can I customize the buyer segments?**  
A: Yes! Edit `backend/app/main.py` in the `analyze_conversations()` function.

---

## 📞 Support

Having issues? Check:
1. **Backend logs:** `backend/uvicorn.log`
2. **Browser console:** Press F12 in your browser
3. **API docs:** http://localhost:8000/docs
4. **This README:** Most issues are covered above

---

<div align="center">

**Built with ❤️ using React, FastAPI, and Exa AI**

[Report Bug](https://github.com/yourusername/scout/issues) · [Request Feature](https://github.com/yourusername/scout/issues)

</div>
