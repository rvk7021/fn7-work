# Scout Backend - Node.js/Express

Node.js backend for the Scout Micro Module.

---

## Quick Start

```bash
npm install
npm start
```

Server will start on http://localhost:8000

---

## API Endpoints

### Health Check
```
GET /api/health
```

### Search Conversations
```
POST /api/scout/search
Body: { "query": "your search query" }
```

### Strategy Details
```
GET /api/scout/strategies/:strategy_id
```

---

## Configuration

Create `.env` file:
```env
SCOUT_EXA_API_KEY=676a6de9-ca8f-4b69-bc9b-f19f319ce99b
PORT=8000
```

---

## Project Structure

```
backend-node/
├── server.js     # Main Express server
├── config.js     # Configuration settings
├── utils.js      # Utility functions
└── package.json  # Dependencies
```

---

## Testing

```bash
# Health check
curl http://localhost:8000/api/health

# Search test
curl -X POST http://localhost:8000/api/scout/search \
  -H "Content-Type: application/json" \
  -d '{"query": "best CRM software"}'
```

---

## Dependencies

- express - Web framework
- cors - CORS middleware
- axios - HTTP client
- dotenv - Environment variables
