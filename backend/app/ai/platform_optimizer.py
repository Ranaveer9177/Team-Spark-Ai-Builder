from typing import Dict, List
import re

class PlatformOptimizer:
    def __init__(self):
        # Platform-specific content guidelines
        self.platform_specs = {
            'instagram': {
                'max_length': 2200,
                'optimal_length': (125, 150),
                'hashtag_limit': 30,
                'optimal_hashtags': (5, 10),
                'style': 'visual_focused',
                'tone': 'casual_inspiring'
            },
            'twitter': {
                'max_length': 280,
                'optimal_length': (71, 100),
                'hashtag_limit': 2,
                'optimal_hashtags': (1, 2),
                'style': 'concise_punchy',
                'tone': 'conversational'
            },
            'facebook': {
                'max_length': 63206,
                'optimal_length': (40, 80),
                'hashtag_limit': 10,
                'optimal_hashtags': (1, 3),
                'style': 'storytelling',
                'tone': 'friendly_personal'
            },
            'linkedin': {
                'max_length': 3000,
                'optimal_length': (150, 300),
                'hashtag_limit': 5,
                'optimal_hashtags': (3, 5),
                'style': 'professional',
                'tone': 'authoritative_helpful'
            },
            'youtube': {
                'max_length': 5000,
                'optimal_length': (200, 400),
                'hashtag_limit': 15,
                'optimal_hashtags': (5, 8),
                'style': 'engaging_descriptive',
                'tone': 'enthusiastic_informative'
            }
        }
    
    def optimize_for_platform(self, content: str, platform: str) -> Dict:
        """
        Optimize content for specific social media platform
        """
        platform = platform.lower()
        if platform not in self.platform_specs:
            platform = 'instagram'  # Default fallback
        
        specs = self.platform_specs[platform]
        
        # Rewrite content based on platform style
        optimized_content = self._rewrite_for_platform(content, platform, specs)
        
        # Truncate if too long
        if len(optimized_content) > specs['max_length']:
            optimized_content = optimized_content[:specs['max_length']-3] + '...'
        
        return {
            'platform': platform.title(),
            'original_content': content,
            'optimized_content': optimized_content,
            'character_count': len(optimized_content),
            'optimal_range': f"{specs['optimal_length'][0]}-{specs['optimal_length'][1]} chars",
            'within_optimal': specs['optimal_length'][0] <= len(optimized_content) <= specs['optimal_length'][1],
            'style_applied': specs['style'],
            'tone': specs['tone']
        }
    
    def _rewrite_for_platform(self, content: str, platform: str, specs: Dict) -> str:
        """
        Rewrite content based on platform-specific style and tone
        """
        if platform == 'twitter':
            return self._optimize_for_twitter(content)
        elif platform == 'linkedin':
            return self._optimize_for_linkedin(content)
        elif platform == 'instagram':
            return self._optimize_for_instagram(content)
        elif platform == 'facebook':
            return self._optimize_for_facebook(content)
        elif platform == 'youtube':
            return self._optimize_for_youtube(content)
        
        return content
    
    def _optimize_for_twitter(self, content: str) -> str:
        """Optimize for Twitter - concise and punchy"""
        # Make it more concise
        content = re.sub(r'\b(very|really|quite|extremely)\s+', '', content)
        content = re.sub(r'\s+', ' ', content).strip()
        
        # Add Twitter-style elements
        if len(content) < 200:
            content = f"🧵 {content}"
        
        return content
    
    def _optimize_for_linkedin(self, content: str) -> str:
        """Optimize for LinkedIn - professional and insightful"""
        # Add professional framing
        if not content.startswith(('In my experience', 'I believe', 'Here\'s what', 'Key insight')):
            content = f"Here's what I've learned: {content}"
        
        # Add professional call-to-action
        if not content.endswith(('?', '!')):
            content += "\n\nWhat's your experience with this?"
        
        return content
    
    def _optimize_for_instagram(self, content: str) -> str:
        """Optimize for Instagram - visual and inspiring"""
        # Add line breaks for readability
        sentences = content.split('. ')
        if len(sentences) > 2:
            content = '.\n\n'.join(sentences)
        
        # Add inspiring element
        if not any(word in content.lower() for word in ['inspire', 'motivate', 'amazing', 'incredible']):
            content = f"✨ {content}"
        
        return content
    
    def _optimize_for_facebook(self, content: str) -> str:
        """Optimize for Facebook - storytelling and personal"""
        # Add personal touch
        if not any(word in content.lower() for word in ['i', 'we', 'my', 'our']):
            content = f"I wanted to share this with you: {content}"
        
        return content
    
    def _optimize_for_youtube(self, content: str) -> str:
        """Optimize for YouTube - engaging and descriptive"""
        # Add engaging hook
        if not content.startswith(('In this video', 'Today we', 'Welcome to', 'Hey everyone')):
            content = f"In this video, we'll explore {content.lower()}"
        
        # Add call-to-action elements
        if not any(phrase in content.lower() for phrase in ['subscribe', 'like', 'comment']):
            content += "\n\nDon't forget to like and subscribe for more content!"
        
        # Add timestamps suggestion
        if len(content) > 200:
            content += "\n\n⏰ Timestamps in the description below!"
        
        return content
    
    def get_platform_recommendations(self, content: str) -> List[Dict]:
        """
        Get optimization recommendations for all platforms
        """
        recommendations = []
        
        for platform in self.platform_specs.keys():
            optimized = self.optimize_for_platform(content, platform)
            recommendations.append(optimized)
        
        return recommendations