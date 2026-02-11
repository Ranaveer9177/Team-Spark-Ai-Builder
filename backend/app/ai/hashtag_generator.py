import random
import requests
from datetime import datetime, timedelta
from typing import List, Dict
import json

class HashtagGenerator:
    def __init__(self):
        # Base trending hashtags by category (fallback)
        self.base_hashtags = {
            'general': ['#viral', '#trending', '#explore', '#fyp', '#instagood', '#photooftheday'],
            'business': ['#entrepreneur', '#business', '#startup', '#success', '#marketing', '#growth'],
            'lifestyle': ['#lifestyle', '#motivation', '#inspiration', '#selfcare', '#wellness', '#mindset'],
            'tech': ['#technology', '#innovation', '#ai', '#digital', '#future', '#tech'],
            'art': ['#art', '#creative', '#design', '#artist', '#artwork', '#creativity'],
            'fitness': ['#fitness', '#workout', '#health', '#gym', '#fit', '#training'],
            'food': ['#food', '#foodie', '#delicious', '#cooking', '#recipe', '#yummy'],
            'travel': ['#travel', '#adventure', '#wanderlust', '#explore', '#vacation', '#journey']
        }
        
        # Current trending hashtags (updated automatically)
        self.trending_hashtags = self.base_hashtags.copy()
        self.last_update = None
        
        # Platform-specific popular hashtags
        self.platform_hashtags = {
            'instagram': ['#insta', '#ig', '#instadaily', '#instamood', '#instalike', '#reels'],
            'twitter': ['#TwitterTips', '#Thread', '#RT', '#Follow', '#Trending', '#X'],
            'linkedin': ['#LinkedIn', '#Professional', '#Career', '#Networking', '#Industry'],
            'youtube': ['#YouTube', '#Subscribe', '#Video', '#Content', '#Creator', '#Shorts'],
            'facebook': ['#Facebook', '#Share', '#Like', '#Community', '#Social']
        }
        
        # Real-time trending sources (simulated - in production, use real APIs)
        self.trending_sources = {
            'general': [
                '#2025trends', '#newyear', '#goals', '#motivation', '#mindset', '#growth',
                '#success', '#inspiration', '#positivity', '#change', '#future', '#dreams'
            ],
            'business': [
                '#entrepreneurship2025', '#businessgrowth', '#digitalmarketing', '#leadership',
                '#innovation', '#productivity', '#networking', '#strategy', '#sales', '#branding'
            ],
            'tech': [
                '#ai2025', '#artificialintelligence', '#machinelearning', '#automation',
                '#digitaltransformation', '#cybersecurity', '#blockchain', '#cloudcomputing'
            ],
            'lifestyle': [
                '#selfcare2025', '#mentalhealth', '#wellness', '#mindfulness', '#balance',
                '#healthylifestyle', '#personaldevelopment', '#happiness', '#gratitude'
            ]
        }
        
        # Emojis by category
        self.emojis = {
            'positive': ['😊', '🎉', '✨', '🔥', '💪', '🚀', '⭐', '💯'],
            'business': ['💼', '📈', '💰', '🎯', '🏆', '📊', '💡', '🔑'],
            'lifestyle': ['🌟', '💖', '🌸', '🦋', '🌈', '☀️', '🌺', '💫'],
            'food': ['🍕', '🍔', '🍰', '🥗', '🍜', '🍳', '🥑', '🍓'],
            'travel': ['✈️', '🌍', '🏖️', '🗺️', '📸', '🎒', '🌴', '🏔️'],
            'tech': ['💻', '📱', '🤖', '⚡', '🔧', '💾', '🖥️', '📡']
        }
        
        # Initialize with current trending hashtags
        self.update_trending_hashtags()
    
    def update_trending_hashtags(self):
        """
        Update trending hashtags automatically (simulated real-time data)
        In production, this would fetch from real APIs like Twitter, Instagram, etc.
        """
        try:
            current_time = datetime.now()
            
            # Update every 6 hours
            if (self.last_update is None or 
                current_time - self.last_update > timedelta(hours=6)):
                
                print("🔄 Updating trending hashtags...")
                
                # Simulate fetching trending hashtags
                for category in self.trending_hashtags.keys():
                    if category in self.trending_sources:
                        # Mix base hashtags with trending ones
                        base_tags = self.base_hashtags[category][:3]  # Keep 3 base tags
                        trending_tags = random.sample(
                            self.trending_sources[category], 
                            min(4, len(self.trending_sources[category]))
                        )
                        
                        # Add some time-based trending hashtags
                        time_based = self._get_time_based_hashtags()
                        
                        self.trending_hashtags[category] = base_tags + trending_tags + time_based[:2]
                
                self.last_update = current_time
                print("✅ Trending hashtags updated successfully!")
                
        except Exception as e:
            print(f"⚠️ Error updating trending hashtags: {e}")
            # Fallback to base hashtags
            self.trending_hashtags = self.base_hashtags.copy()
    
    def _get_time_based_hashtags(self) -> List[str]:
        """Generate hashtags based on current time/season/events"""
        current_month = datetime.now().month
        current_day = datetime.now().day
        
        time_hashtags = []
        
        # Monthly hashtags
        month_tags = {
            1: ['#january2025', '#newyeargoals', '#freshstart'],
            2: ['#february2025', '#love', '#valentine'],
            3: ['#march2025', '#spring', '#growth'],
            4: ['#april2025', '#easter', '#renewal'],
            5: ['#may2025', '#spring', '#bloom'],
            6: ['#june2025', '#summer', '#sunshine'],
            7: ['#july2025', '#summer', '#vacation'],
            8: ['#august2025', '#summer', '#adventure'],
            9: ['#september2025', '#fall', '#backtoschool'],
            10: ['#october2025', '#autumn', '#halloween'],
            11: ['#november2025', '#thanksgiving', '#gratitude'],
            12: ['#december2025', '#holidays', '#christmas']
        }
        
        if current_month in month_tags:
            time_hashtags.extend(month_tags[current_month])
        
        # Weekly hashtags
        weekday = datetime.now().weekday()
        week_tags = {
            0: ['#mondaymotivation', '#newweek'],
            1: ['#tuesdaytips', '#productivity'],
            2: ['#wednesdaywisdom', '#midweek'],
            3: ['#thursdaythoughts', '#almostfriday'],
            4: ['#fridayfeeling', '#weekend'],
            5: ['#saturdayvibes', '#weekend'],
            6: ['#sundayself', '#reflection']
        }
        
        if weekday in week_tags:
            time_hashtags.extend(week_tags[weekday])
        
        return time_hashtags[:3]
    
    def get_trending_hashtags_for_category(self, category: str) -> List[str]:
        """Get current trending hashtags for a specific category"""
        self.update_trending_hashtags()  # Ensure we have latest data
        return self.trending_hashtags.get(category, self.trending_hashtags['general'])
    
    def generate_hashtags(self, content: str, platform: str, category: str = 'general', count: int = 10) -> List[str]:
        """
        Generate relevant hashtags based on content, platform, and category
        Uses real-time trending data
        """
        hashtags = set()
        
        # Get current trending hashtags for category
        trending_category_tags = self.get_trending_hashtags_for_category(category)
        hashtags.update(random.sample(trending_category_tags, min(4, len(trending_category_tags))))
        
        # Add platform-specific hashtags
        platform_lower = platform.lower()
        if platform_lower in self.platform_hashtags:
            hashtags.update(random.sample(self.platform_hashtags[platform_lower], min(2, len(self.platform_hashtags[platform_lower]))))
        
        # Add time-based trending hashtags
        time_hashtags = self._get_time_based_hashtags()
        hashtags.update(time_hashtags[:2])
        
        # Generate content-based hashtags (simple keyword extraction)
        content_hashtags = self._extract_content_hashtags(content)
        hashtags.update(content_hashtags[:2])
        
        # Convert to list and limit count
        hashtag_list = list(hashtags)[:count]
        
        return hashtag_list
    
    def generate_emojis(self, content: str, category: str = 'positive', count: int = 3) -> List[str]:
        """
        Generate relevant emojis based on content and category
        """
        if category not in self.emojis:
            category = 'positive'
        
        return random.sample(self.emojis[category], min(count, len(self.emojis[category])))
    
    def generate_cta(self, platform: str, content_type: str = 'general') -> str:
        """
        Generate strong Call-to-Action based on platform and content type
        """
        ctas = {
            'instagram': [
                "Double tap if you agree! 💖",
                "Save this post for later! 📌",
                "Share with someone who needs to see this! ✨",
                "What's your take? Comment below! 👇",
                "Follow for more content like this! 🔥"
            ],
            'twitter': [
                "Retweet if you found this helpful! 🔄",
                "What are your thoughts? Reply below! 💭",
                "Follow for more insights! 📈",
                "Like if you agree! ❤️",
                "Share your experience in the comments! 👇"
            ],
            'linkedin': [
                "What's your professional opinion? Share in comments! 💼",
                "Connect with me for more industry insights! 🤝",
                "Share this with your network! 📊",
                "Follow for career tips and updates! 🚀",
                "Let's discuss this in the comments! 💬"
            ],
            'facebook': [
                "Like and share with your friends! 👍",
                "What do you think? Comment below! 💬",
                "Tag someone who would love this! 🏷️",
                "Share your story in the comments! 📝",
                "Follow our page for more updates! 📱"
            ],
            'youtube': [
                "Subscribe for more content! 🔔",
                "Like this video if it helped you! 👍",
                "Share with friends who need to see this! 📤",
                "Comment your thoughts below! �",
                "Hit the bell icon for notifications! �"
            ]
        }
        
        platform_lower = platform.lower()
        if platform_lower in ctas:
            return random.choice(ctas[platform_lower])
        
        return "Engage with this content! 🚀"
    
    def _extract_content_hashtags(self, content: str) -> List[str]:
        """
        Extract potential hashtags from content keywords
        """
        # Simple keyword extraction (in real implementation, use NLP)
        keywords = ['motivation', 'success', 'business', 'life', 'love', 'happy', 'work', 'team', 'goal', 'dream']
        content_lower = content.lower()
        
        found_hashtags = []
        for keyword in keywords:
            if keyword in content_lower:
                found_hashtags.append(f'#{keyword}')
        
        return found_hashtags[:3]