# Scout - AI-Powered Buyer Conversation Finder

Find and engage with potential customers actively discussing your products across social media platforms.

---

## What is Scout?

Scout helps businesses discover real buyer conversations on Reddit, X (Twitter), LinkedIn, Facebook, and YouTube.

**Key Features:**
- 🔍 Find conversations with high buyer intent
- 🎯 Auto-categorize by buyer type (comparison seekers, budget buyers, etc.)
- 💡 Generate engagement strategies
- 📊 Predict traffic potential

---

## Quick Start

### Prerequisites
- Node.js 16 or higher
- npm (comes with Node.js)

### Start the App

**macOS/Linux:**
```bash
./start.sh
```

**Windows:**
```bash
start.bat
```

That's it! The script will install dependencies and start both backend and frontend automatically.

### Manual Start

**1. Install Dependencies**
```bash
# Frontend
npm install

# Backend
cd backend-node
npm install
```

**2. Start Backend**
```bash
cd backend-node
npm start
```

**3. Start Frontend** (new terminal)
```bash
npm start
```

---

## Usage

1. Open http://localhost:3000
2. Type your query: "best CRM software" or "project management tools"
3. View engagement strategies and buyer segments

---

## Project Structure

```
ritesh/
├── backend-node/             # Node.js/Express backend
│   ├── server.js            # Main server
│   ├── config.js            # Configuration
│   └── utils.js             # Utility functions
│
├── src/                      # React frontend
│   ├── App.js               # Main app
│   └── components/          # UI components
│
├── start.sh                  # Startup script (Unix)
├── start.bat                 # Startup script (Windows)
└── package.json             # Frontend dependencies
```

---

## API Endpoints

### Health Check
```bash
GET /api/health
```

### Search Conversations
```bash
POST /api/scout/search
Content-Type: application/json

{
  "query": "best CRM software"
}
```

Returns strategies with buyer segments, posts, and engagement insights.

---

## Configuration

### Backend (`backend-node/.env`)
```env
SCOUT_EXA_API_KEY=676a6de9-ca8f-4b69-bc9b-f19f319ce99b
PORT=8000
```

### Frontend (`.env` - optional)
```env
REACT_APP_BACKEND_URL=http://localhost:8000
```

---

## Technology Stack

**Frontend:** React 18.2  
**Backend:** Node.js + Express  
**AI Search:** Exa API  
**Analysis:** Custom ML buyer segmentation

---

## Buyer Segments

Scout automatically identifies:

1. **Comparison Seekers** - Comparing products
2. **Budget Buyers** - Looking for deals
3. **Health-Conscious** - Concerned about safety/ingredients
4. **Frustrated Buyers** - Had bad experiences
5. **General Buyers** - Active researchers

---

## Testing

### Backend Health
```bash
curl http://localhost:8000/api/health
```

### Search API
```bash
curl -X POST http://localhost:8000/api/scout/search \
  -H "Content-Type: application/json" \
  -d '{"query": "best laptops for programming"}'
```

### Test Suite
```bash
node test-backend.js
```

---

## Troubleshooting

### Port 8000 already in use
```bash
lsof -ti:8000 | xargs kill -9  # macOS/Linux
```

### Port 3000 already in use
```bash
lsof -ti:3000 | xargs kill -9  # macOS/Linux
```

### Backend not starting
```bash
cd backend-node
rm -rf node_modules
npm install
npm start
```

---

## Example Queries

Try these in Scout:
- "best CRM for small business"
- "project management tools comparison"
- "affordable skincare products"
- "noise cancelling headphones under $200"

---

## License

FN7 Platform Guidelines

---

**Built with React, Node.js, and Exa AI** 🚀
