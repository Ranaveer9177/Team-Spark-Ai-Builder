from datetime import datetime, timedelta
import random
from typing import Dict, List, Tuple

class TimePredictor:
    def __init__(self):
        # Platform-specific optimal posting times (hour of day)
        self.platform_optimal_times = {
            'instagram': [8, 11, 13, 17, 19],  # 8am, 11am, 1pm, 5pm, 7pm
            'twitter': [9, 12, 15, 18],        # 9am, 12pm, 3pm, 6pm
            'facebook': [9, 13, 15],           # 9am, 1pm, 3pm
            'linkedin': [8, 12, 17],           # 8am, 12pm, 5pm
            'youtube': [14, 16, 18, 20],       # 2pm, 4pm, 6pm, 8pm
        }
        
        # Day of week multipliers (Monday=0, Sunday=6)
        self.day_multipliers = {
            'instagram': [0.8, 0.9, 1.0, 1.1, 1.2, 0.7, 0.6],
            'twitter': [1.0, 1.1, 1.2, 1.1, 1.0, 0.8, 0.7],
            'facebook': [0.9, 1.0, 1.1, 1.0, 0.9, 0.8, 0.7],
            'linkedin': [1.2, 1.3, 1.2, 1.1, 1.0, 0.5, 0.4],
            'youtube': [0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.2],
        }
    
    def predict_best_times(self, platform: str, content_type: str = 'general') -> List[Dict]:
        """
        Predict the best posting times for the next 7 days
        """
        platform = platform.lower()
        if platform not in self.platform_optimal_times:
            platform = 'instagram'  # Default fallback
        
        best_times = []
        now = datetime.now()
        
        for day_offset in range(7):
            target_date = now + timedelta(days=day_offset)
            day_of_week = target_date.weekday()
            
            # Get optimal hours for this platform
            optimal_hours = self.platform_optimal_times[platform]
            day_multiplier = self.day_multipliers[platform][day_of_week]
            
            for hour in optimal_hours:
                posting_time = target_date.replace(hour=hour, minute=0, second=0, microsecond=0)
                
                # Skip past times
                if posting_time <= now:
                    continue
                
                # Calculate engagement score (0-100)
                base_score = 75
                time_bonus = random.uniform(-10, 15)  # Time-specific variance
                day_bonus = (day_multiplier - 1) * 20  # Day-specific bonus
                content_bonus = self._get_content_type_bonus(content_type, hour)
                
                engagement_score = min(100, max(0, base_score + time_bonus + day_bonus + content_bonus))
                
                best_times.append({
                    'datetime': posting_time.isoformat(),
                    'day': posting_time.strftime('%A'),
                    'time': posting_time.strftime('%I:%M %p'),
                    'engagement_score': round(engagement_score, 1),
                    'platform': platform.title()
                })
        
        # Sort by engagement score and return top 10
        return sorted(best_times, key=lambda x: x['engagement_score'], reverse=True)[:10]
    
    def _get_content_type_bonus(self, content_type: str, hour: int) -> float:
        """Get bonus score based on content type and time"""
        bonuses = {
            'educational': 5 if 9 <= hour <= 17 else -3,
            'entertainment': 8 if hour >= 17 or hour <= 10 else -2,
            'promotional': 3 if 12 <= hour <= 15 else -5,
            'news': 10 if 7 <= hour <= 9 or 17 <= hour <= 19 else -3,
            'general': 0
        }
        return bonuses.get(content_type.lower(), 0)
    
    def predict_reach_engagement(self, platform: str, content: str, posting_time: str) -> Dict:
        """
        Predict reach and engagement metrics for given content and time
        """
        # Simple prediction based on content length, platform, and time
        content_length = len(content)
        platform = platform.lower()
        
        # Base metrics by platform
        base_metrics = {
            'instagram': {'reach': 500, 'likes': 25, 'comments': 3, 'shares': 2},
            'twitter': {'reach': 300, 'likes': 15, 'comments': 2, 'shares': 5},
            'facebook': {'reach': 400, 'likes': 20, 'comments': 4, 'shares': 3},
            'linkedin': {'reach': 200, 'likes': 10, 'comments': 2, 'shares': 1},
            'youtube': {'reach': 1200, 'likes': 60, 'comments': 12, 'shares': 8},
        }
        
        metrics = base_metrics.get(platform, base_metrics['instagram'])
        
        # Content length multiplier
        length_multiplier = 1.2 if 50 <= content_length <= 150 else 0.8
        
        # Time quality multiplier (simplified)
        time_multiplier = random.uniform(0.7, 1.3)
        
        # Apply multipliers
        predicted_metrics = {}
        for key, value in metrics.items():
            predicted_metrics[key] = int(value * length_multiplier * time_multiplier)
        
        return predicted_metrics