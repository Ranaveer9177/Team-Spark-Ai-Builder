from textblob import TextBlob
import numpy as np

class SentimentAnalyzer:
    def __init__(self):
        pass
    
    def analyze_sentiment(self, text: str) -> float:
        """
        Analyze sentiment of text and return score between 0 and 1
        0 = very negative, 0.5 = neutral, 1 = very positive
        """
        try:
            blob = TextBlob(text)
            # TextBlob returns polarity between -1 and 1
            # Convert to 0-1 scale
            polarity = blob.sentiment.polarity
            normalized_score = (polarity + 1) / 2
            return round(normalized_score, 3)
        except Exception as e:
            print(f"Error analyzing sentiment: {e}")
            return 0.5  # Return neutral if error
    
    def get_sentiment_label(self, score: float) -> str:
        """Convert sentiment score to human-readable label"""
        if score >= 0.7:
            return "Positive"
        elif score >= 0.3:
            return "Neutral"
        else:
            return "Negative"