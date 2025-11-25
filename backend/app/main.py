from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import httpx
import json
from .config import (
    SCOUT_EXA_API_KEY,
    EXA_API_BASE_URL,
    API_TITLE,
    ALLOWED_ORIGINS,
    EXA_DEFAULT_NUM_RESULTS,
    EXA_MAX_TEXT_CHARACTERS,
    EXA_REQUEST_TIMEOUT
)

app = FastAPI(title=API_TITLE)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response models
class SearchRequest(BaseModel):
    query: str

class Post(BaseModel):
    url: str
    title: str
    text: str
    platform: str
    author: Optional[str] = None
    published_date: Optional[str] = None

class Strategy(BaseModel):
    id: str
    strategy: str
    buyer_segment: str
    opportunity: str
    post_count: int
    platforms: List[str]
    expected_clicks: int
    traffic_reason: str
    posts: List[Post]

class SearchResponse(BaseModel):
    strategies: List[Strategy]
    total_posts: int

def detect_platform(url: str) -> str:
    """Detect platform from URL"""
    url_lower = url.lower()
    if 'reddit.com' in url_lower:
        return 'Reddit'
    elif 'twitter.com' in url_lower or 'x.com' in url_lower:
        return 'X'
    elif 'linkedin.com' in url_lower:
        return 'LinkedIn'
    elif 'facebook.com' in url_lower:
        return 'Facebook'
    elif 'youtube.com' in url_lower or 'youtu.be' in url_lower:
        return 'YouTube'
    else:
        return 'Other'

def analyze_conversations(posts: List[dict]) -> List[Strategy]:
    """Analyze conversations and generate engagement strategies"""
    strategies = []
    
    # Group posts by intent/theme
    # This is a simplified version - in production, you'd use ML/NLP
    
    # Strategy 1: Product comparison seekers
    comparison_posts = [p for p in posts if any(word in p.get('text', '').lower() 
                      for word in ['compare', 'vs', 'versus', 'better', 'difference', 'recommendation'])]
    if comparison_posts:
        platforms = list(set([detect_platform(p['url']) for p in comparison_posts]))
        strategies.append(Strategy(
            id="strategy-1",
            strategy="Buyers actively comparing products and seeking unbiased recommendations",
            buyer_segment="Comparison Seekers",
            opportunity="Provide detailed product comparisons with unbiased recommendations",
            post_count=len(comparison_posts),
            platforms=platforms,
            expected_clicks=9,
            traffic_reason="buyers research thoroughly before making purchase decisions",
            posts=[Post(url=p['url'], title=p.get('title', ''), text=p.get('text', ''), platform=detect_platform(p['url']), author=p.get('author'), published_date=p.get('published_date')) for p in comparison_posts[:7]]
        ))
    
    # Strategy 2: Budget-conscious buyers
    budget_posts = [p for p in posts if any(word in p.get('text', '').lower() 
                   for word in ['budget', 'cheap', 'affordable', 'price', 'cost', 'deal', 'discount'])]
    if budget_posts:
        platforms = list(set([detect_platform(p['url']) for p in budget_posts]))
        strategies.append(Strategy(
            id="strategy-2",
            strategy="Budget-conscious buyers seeking value deals and ready to purchase",
            buyer_segment="Budget Buyers",
            opportunity="Share budget-friendly routine bundles with cost breakdowns",
            post_count=len(budget_posts),
            platforms=platforms,
            expected_clicks=9,
            traffic_reason="price-sensitive buyers evaluate every deal carefully",
            posts=[Post(url=p['url'], title=p.get('title', ''), text=p.get('text', ''), platform=detect_platform(p['url']), author=p.get('author'), published_date=p.get('published_date')) for p in budget_posts[:11]]
        ))
    
    # Strategy 3: Health-conscious buyers
    health_posts = [p for p in posts if any(word in p.get('text', '').lower() 
                   for word in ['ingredient', 'safe', 'natural', 'organic', 'chemical', 'toxic', 'harmful'])]
    if health_posts:
        platforms = list(set([detect_platform(p['url']) for p in health_posts]))
        strategies.append(Strategy(
            id="strategy-3",
            strategy="Health-conscious buyers questioning ingredient safety and seeking education",
            buyer_segment="Health-Conscious Buyers",
            opportunity="Educate on ingredient safety with scientific evidence",
            post_count=len(health_posts),
            platforms=platforms,
            expected_clicks=9,
            traffic_reason="health-focused buyers verify ingredient claims extensively",
            posts=[Post(url=p['url'], title=p.get('title', ''), text=p.get('text', ''), platform=detect_platform(p['url']), author=p.get('author'), published_date=p.get('published_date')) for p in health_posts[:9]]
        ))
    
    # Strategy 4: Frustrated buyers (negative sentiment)
    frustrated_posts = [p for p in posts if any(word in p.get('text', '').lower() 
                        for word in ['breakout', 'irritation', 'rash', 'bad', 'terrible', 'awful', 'hate', 'disappointed'])]
    if frustrated_posts:
        platforms = list(set([detect_platform(p['url']) for p in frustrated_posts]))
        strategies.append(Strategy(
            id="strategy-4",
            strategy="Frustrated buyers experiencing breakouts from products",
            buyer_segment="Frustrated Buyers",
            opportunity="Offer gentle alternatives with proven results",
            post_count=len(frustrated_posts),
            platforms=platforms,
            expected_clicks=9,
            traffic_reason="frustrated buyers actively search for immediate solutions",
            posts=[Post(url=p['url'], title=p.get('title', ''), text=p.get('text', ''), platform=detect_platform(p['url']), author=p.get('author'), published_date=p.get('published_date')) for p in frustrated_posts[:15]]
        ))
    
    # If no specific strategies found, create a general one
    if not strategies and posts:
        platforms = list(set([detect_platform(p['url']) for p in posts]))
        strategies.append(Strategy(
            id="strategy-general",
            strategy="Active buyers discussing the topic",
            buyer_segment="General Buyers",
            opportunity="Engage with helpful information and product recommendations",
            post_count=len(posts),
            platforms=platforms,
            expected_clicks=7,
            traffic_reason="buyers are actively researching and engaging",
            posts=[Post(url=p['url'], title=p.get('title', ''), text=p.get('text', ''), platform=detect_platform(p['url']), author=p.get('author'), published_date=p.get('published_date')) for p in posts[:10]]
        ))
    
    return strategies

@app.get("/api/health")
def health():
    return {"status": "ok", "service": "scout-api"}

@app.post("/api/scout/search", response_model=SearchResponse)
async def search_conversations(
    request: SearchRequest,
    authorization: Optional[str] = Header(None)
):
    """
    Search for buyer conversations using Exa API and generate engagement strategies
    """
    try:
        # Call Exa API to search for conversations
        async with httpx.AsyncClient() as client:
            exa_response = await client.post(
                EXA_API_BASE_URL,
                headers={
                    "x-api-key": SCOUT_EXA_API_KEY,
                    "Content-Type": "application/json"
                },
                json={
                    "query": request.query,
                    "type": "neural",
                    "use_autoprompt": True,
                    "num_results": EXA_DEFAULT_NUM_RESULTS,
                    "contents": {
                        "text": {
                            "max_characters": EXA_MAX_TEXT_CHARACTERS
                        }
                    }
                },
                timeout=EXA_REQUEST_TIMEOUT
            )
            
            if exa_response.status_code != 200:
                raise HTTPException(
                    status_code=exa_response.status_code,
                    detail=f"Exa API error: {exa_response.text}"
                )
            
            exa_data = exa_response.json()
            
            # Transform Exa results to our post format
            posts = []
            for result in exa_data.get("results", []):
                post = {
                    "url": result.get("url", ""),
                    "title": result.get("title", ""),
                    "text": result.get("text", ""),
                    "author": result.get("author", ""),
                    "published_date": result.get("published_date", "")
                }
                posts.append(post)
            
            # Analyze conversations and generate strategies
            strategies = analyze_conversations(posts)
            
            total_posts = len(posts)
            
            return SearchResponse(
                strategies=strategies,
                total_posts=total_posts
            )
            
    except httpx.TimeoutException:
        raise HTTPException(status_code=504, detail="Request timeout")
    except httpx.RequestError as e:
        raise HTTPException(status_code=500, detail=f"Request error: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")

@app.get("/api/scout/strategies/{strategy_id}")
async def get_strategy_details(
    strategy_id: str,
    authorization: Optional[str] = Header(None)
):
    """
    Get detailed information about a specific engagement strategy
    """
    # TODO: Implement strategy details retrieval from database
    return {"strategy_id": strategy_id, "details": "Not implemented yet"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

