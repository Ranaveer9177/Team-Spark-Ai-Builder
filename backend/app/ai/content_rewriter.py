import re
from typing import List

class ContentRewriter:
    def __init__(self):
        # Simple enhancement patterns
        self.enhancement_patterns = {
            'engagement': [
                ('!', ' - this is exciting!'),
                ('great', 'amazing'),
                ('good', 'excellent'),
                ('nice', 'fantastic'),
            ],
            'clarity': [
                (r'\b(very|really|quite)\s+', ''),  # Remove weak modifiers
                (r'\s+', ' '),  # Clean up extra spaces
            ],
            'action': [
                ('you should', 'you can'),
                ('try to', 'take action to'),
                ('maybe', 'definitely'),
            ]
        }
    
    def rewrite_content(self, text: str, style: str = 'engagement') -> str:
        """
        Rewrite content to improve engagement, clarity, or action-orientation
        """
        try:
            enhanced_text = text
            
            if style in self.enhancement_patterns:
                patterns = self.enhancement_patterns[style]
                
                for pattern, replacement in patterns:
                    if isinstance(pattern, str):
                        enhanced_text = enhanced_text.replace(pattern, replacement)
                    else:  # regex pattern
                        enhanced_text = re.sub(pattern, replacement, enhanced_text)
            
            # Add engaging prefix
            if style == 'engagement':
                enhanced_text = f"🚀 {enhanced_text}"
            
            return enhanced_text.strip()
            
        except Exception as e:
            print(f"Error rewriting content: {e}")
            return text
    
    def suggest_improvements(self, text: str) -> List[str]:
        """Suggest specific improvements for the content"""
        suggestions = []
        
        if len(text.split()) < 10:
            suggestions.append("Consider adding more detail to make your content more informative")
        
        if '!' not in text and '?' not in text:
            suggestions.append("Add some excitement with exclamation points or engage readers with questions")
        
        if not any(word in text.lower() for word in ['you', 'your', 'we', 'us']):
            suggestions.append("Make it more personal by using 'you' or 'we' to connect with readers")
        
        return suggestions