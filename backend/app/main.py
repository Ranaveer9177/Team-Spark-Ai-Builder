from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
import uvicorn
from .ai.sentiment_analyzer import SentimentAnalyzer
from .ai.content_rewriter import ContentRewriter
from .ai.time_predictor import TimePredictor
from .ai.hashtag_generator import HashtagGenerator
from .ai.platform_optimizer import PlatformOptimizer
from .ai.content_enhancer import ContentEnhancer

app = FastAPI(title="Smart Social Media Scheduler API", version="1.0.0")

# Initialize AI components
sentiment_analyzer = SentimentAnalyzer()
content_rewriter = ContentRewriter()
time_predictor = TimePredictor()
hashtag_generator = HashtagGenerator()
platform_optimizer = PlatformOptimizer()
content_enhancer = ContentEnhancer()

# CORS middleware for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class ContentCreate(BaseModel):
    title: str
    content: str
    user_id: int
    platforms: List[str] = ['instagram']
    category: str = 'general'
    content_type: str = 'general'

class ContentOptimization(BaseModel):
    content: str
    platforms: List[str]
    category: str = 'general'
    content_type: str = 'general'

class ContentEnhancement(BaseModel):
    title: str
    content: str
    platform: str = 'general'

class ContentResponse(BaseModel):
    id: int
    title: str
    content: str
    user_id: int
    platforms: List[str]
    sentiment_score: Optional[float] = None
    optimized_versions: Optional[Dict] = None
    best_times: Optional[List[Dict]] = None
    hashtags: Optional[List[str]] = None
    emojis: Optional[List[str]] = None
    cta_suggestions: Optional[List[str]] = None
    reach_predictions: Optional[Dict] = None

class User(BaseModel):
    id: int
    username: str
    email: str

# In-memory storage (replace with database)
contents = []
users = [
    {"id": 1, "username": "demo_user", "email": "demo@example.com"}
]

@app.get("/")
async def root():
    return {"message": "Smart Social Media Scheduler API", "version": "1.0.0"}

@app.get("/api/users", response_model=List[User])
async def get_users():
    return users

@app.post("/api/content", response_model=ContentResponse)
async def create_content(content: ContentCreate):
    # AI processing for all platforms
    sentiment_score = sentiment_analyzer.analyze_sentiment(content.content)
    
    # Optimize content for each platform
    optimized_versions = {}
    best_times = {}
    reach_predictions = {}
    cta_suggestions = []
    
    for platform in content.platforms:
        # Platform optimization
        optimized = platform_optimizer.optimize_for_platform(content.content, platform)
        optimized_versions[platform] = optimized
        
        # Best posting times
        times = time_predictor.predict_best_times(platform, content.content_type)
        best_times[platform] = times[:3]  # Top 3 times per platform
        
        # Reach predictions
        if times:
            predictions = time_predictor.predict_reach_engagement(
                platform, content.content, times[0]['datetime']
            )
            reach_predictions[platform] = predictions
        
        # CTA suggestions
        cta = hashtag_generator.generate_cta(platform, content.content_type)
        cta_suggestions.append(f"{platform.title()}: {cta}")
    
    # Generate hashtags and emojis
    hashtags = hashtag_generator.generate_hashtags(
        content.content, content.platforms[0], content.category
    )
    emojis = hashtag_generator.generate_emojis(content.content, content.category)
    
    new_content = {
        "id": len(contents) + 1,
        "title": content.title,
        "content": content.content,
        "user_id": content.user_id,
        "platforms": content.platforms,
        "sentiment_score": sentiment_score,
        "optimized_versions": optimized_versions,
        "best_times": best_times,
        "hashtags": hashtags,
        "emojis": emojis,
        "cta_suggestions": cta_suggestions,
        "reach_predictions": reach_predictions
    }
    contents.append(new_content)
    return new_content

@app.get("/api/content", response_model=List[ContentResponse])
async def get_content():
    return contents

@app.get("/api/content/{content_id}", response_model=ContentResponse)
async def get_content_by_id(content_id: int):
    content = next((c for c in contents if c["id"] == content_id), None)
    if not content:
        raise HTTPException(status_code=404, detail="Content not found")
    return content

@app.post("/api/optimize")
async def optimize_content(optimization: ContentOptimization):
    """
    Optimize content for multiple platforms without saving
    """
    # AI processing for all platforms
    sentiment_score = sentiment_analyzer.analyze_sentiment(optimization.content)
    
    # Optimize content for each platform
    optimized_versions = {}
    best_times = {}
    reach_predictions = {}
    cta_suggestions = []
    
    for platform in optimization.platforms:
        # Platform optimization
        optimized = platform_optimizer.optimize_for_platform(optimization.content, platform)
        optimized_versions[platform] = optimized
        
        # Best posting times
        times = time_predictor.predict_best_times(platform, optimization.content_type)
        best_times[platform] = times[:5]  # Top 5 times per platform
        
        # Reach predictions for best time
        if times:
            predictions = time_predictor.predict_reach_engagement(
                platform, optimization.content, times[0]['datetime']
            )
            reach_predictions[platform] = predictions
        
        # CTA suggestions
        cta = hashtag_generator.generate_cta(platform, optimization.content_type)
        cta_suggestions.append({
            'platform': platform.title(),
            'cta': cta
        })
    
    # Generate hashtags and emojis
    hashtags = hashtag_generator.generate_hashtags(
        optimization.content, optimization.platforms[0], optimization.category
    )
    emojis = hashtag_generator.generate_emojis(optimization.content, optimization.category)
    
    return {
        "original_content": optimization.content,
        "sentiment_score": sentiment_score,
        "optimized_versions": optimized_versions,
        "best_times": best_times,
        "hashtags": hashtags,
        "emojis": emojis,
        "cta_suggestions": cta_suggestions,
        "reach_predictions": reach_predictions
    }

@app.get("/api/platforms")
async def get_supported_platforms():
    """Get list of supported social media platforms"""
    return {
        "platforms": [
            {"id": "instagram", "name": "Instagram", "icon": "📷"},
            {"id": "twitter", "name": "Twitter", "icon": "🐦"},
            {"id": "facebook", "name": "Facebook", "icon": "📘"},
            {"id": "linkedin", "name": "LinkedIn", "icon": "💼"},
            {"id": "youtube", "name": "YouTube", "icon": "📺"}
        ]
    }

@app.get("/api/categories")
async def get_content_categories():
    """Get list of content categories"""
    return {
        "categories": [
            {"id": "general", "name": "General"},
            {"id": "business", "name": "Business"},
            {"id": "lifestyle", "name": "Lifestyle"},
            {"id": "tech", "name": "Technology"},
            {"id": "art", "name": "Art & Design"},
            {"id": "fitness", "name": "Fitness"},
            {"id": "food", "name": "Food"},
            {"id": "travel", "name": "Travel"}
        ]
    }

@app.get("/api/hashtags/trending")
async def get_trending_hashtags():
    """Get current trending hashtags by category"""
    hashtag_generator.update_trending_hashtags()  # Force update
    return {
        "trending_hashtags": hashtag_generator.trending_hashtags,
        "last_updated": hashtag_generator.last_update.isoformat() if hashtag_generator.last_update else None,
        "update_frequency": "Every 6 hours"
    }

@app.post("/api/hashtags/refresh")
async def refresh_trending_hashtags():
    """Manually refresh trending hashtags"""
    hashtag_generator.last_update = None  # Force refresh
    hashtag_generator.update_trending_hashtags()
    return {
        "message": "Trending hashtags refreshed successfully!",
        "updated_at": hashtag_generator.last_update.isoformat(),
        "trending_count": sum(len(tags) for tags in hashtag_generator.trending_hashtags.values())
    }

@app.post("/api/enhance/titles")
async def enhance_titles(enhancement: ContentEnhancement):
    """Generate improved title suggestions"""
    suggestions = content_enhancer.suggest_improved_titles(
        enhancement.title, 
        enhancement.content, 
        enhancement.platform
    )
    return {
        "original_title": enhancement.title,
        "suggestions": suggestions,
        "platform": enhancement.platform
    }

@app.post("/api/enhance/content")
async def enhance_content(enhancement: ContentEnhancement):
    """Generate improved content suggestions"""
    result = content_enhancer.suggest_improved_content(
        enhancement.content,
        enhancement.title,
        enhancement.platform
    )
    return result

@app.post("/api/enhance/complete")
async def enhance_complete(enhancement: ContentEnhancement):
    """Get both title and content suggestions"""
    title_suggestions = content_enhancer.suggest_improved_titles(
        enhancement.title, 
        enhancement.content, 
        enhancement.platform
    )
    content_result = content_enhancer.suggest_improved_content(
        enhancement.content,
        enhancement.title,
        enhancement.platform
    )
    
    return {
        "original": {
            "title": enhancement.title,
            "content": enhancement.content
        },
        "title_suggestions": title_suggestions,
        "content_enhancement": content_result,
        "platform": enhancement.platform
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)