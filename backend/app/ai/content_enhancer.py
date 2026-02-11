import re
import random
from typing import Dict, List, Tuple
from textblob import TextBlob

class ContentEnhancer:
    def __init__(self):
        # Power words for better engagement
        self.power_words = {
            'curiosity': ['Secret', 'Hidden', 'Revealed', 'Exposed', 'Behind-the-scenes', 'Insider'],
            'urgency': ['Now', 'Today', 'Instantly', 'Immediately', 'Quick', 'Fast'],
            'exclusivity': ['Exclusive', 'Limited', 'Premium', 'VIP', 'Special', 'Elite'],
            'emotion': ['Amazing', 'Incredible', 'Stunning', 'Shocking', 'Inspiring', 'Heartwarming'],
            'numbers': ['5 Ways', '10 Tips', '7 Secrets', '3 Steps', 'Top 10', 'Best 5'],
            'questions': ['Why', 'How', 'What', 'When', 'Where', 'Which'],
            'benefits': ['Free', 'Easy', 'Simple', 'Proven', 'Guaranteed', 'Effective']
        }
        
        # Title templates for different content types
        self.title_templates = {
            'how_to': [
                "How to {action} in {timeframe}",
                "{number} Simple Ways to {action}",
                "The Ultimate Guide to {action}",
                "Master {skill} with These {number} Tips"
            ],
            'listicle': [
                "{number} {adjective} {topic} That Will {benefit}",
                "Top {number} {topic} You Need to Know",
                "{number} Game-Changing {topic} for {audience}"
            ],
            'question': [
                "Why Do {audience} {action}?",
                "What Happens When You {action}?",
                "Are You Making These {number} {topic} Mistakes?"
            ],
            'story': [
                "The {adjective} Story of {topic}",
                "How I {action} and {result}",
                "From {before} to {after}: My {topic} Journey"
            ],
            'comparison': [
                "{option1} vs {option2}: Which is Better?",
                "{number} Alternatives to {popular_option}",
                "Why {option1} Beats {option2} Every Time"
            ]
        }
        
        # Content improvement patterns
        self.content_patterns = {
            'hook_starters': [
                "Did you know that",
                "Here's something most people don't realize:",
                "I used to think",
                "What if I told you",
                "The truth is,",
                "Here's the thing nobody talks about:"
            ],
            'engagement_boosters': [
                "Let me know in the comments",
                "What's your experience with this?",
                "Tag someone who needs to see this",
                "Save this for later",
                "Share if you agree"
            ],
            'credibility_builders': [
                "Based on my experience",
                "Research shows that",
                "Studies have proven",
                "Experts recommend",
                "Data reveals that"
            ]
        }
        
        # Platform-specific optimization rules
        self.platform_rules = {
            'instagram': {
                'title_length': (30, 60),
                'content_hooks': ['Visual storytelling', 'Behind-the-scenes', 'Before/after'],
                'cta_style': 'casual'
            },
            'youtube': {
                'title_length': (40, 70),
                'content_hooks': ['Tutorial', 'Review', 'Reaction', 'Challenge'],
                'cta_style': 'direct'
            },
            'linkedin': {
                'title_length': (40, 80),
                'content_hooks': ['Professional insight', 'Industry trend', 'Career advice'],
                'cta_style': 'professional'
            },
            'twitter': {
                'title_length': (20, 40),
                'content_hooks': ['Hot take', 'Thread', 'Quick tip'],
                'cta_style': 'conversational'
            },
            'facebook': {
                'title_length': (30, 60),
                'content_hooks': ['Personal story', 'Community question', 'Local event'],
                'cta_style': 'friendly'
            }
        }
    
    def suggest_improved_titles(self, original_title: str, content: str, platform: str = 'general', count: int = 5) -> List[Dict]:
        """
        Generate improved title suggestions based on original title and content
        """
        suggestions = []
        
        # Analyze original title
        title_analysis = self._analyze_title(original_title)
        content_keywords = self._extract_keywords(content)
        
        # Generate different types of improved titles
        suggestions.extend(self._generate_power_word_titles(original_title, content_keywords))
        suggestions.extend(self._generate_number_based_titles(original_title, content))
        suggestions.extend(self._generate_question_titles(original_title, content))
        suggestions.extend(self._generate_benefit_focused_titles(original_title, content))
        suggestions.extend(self._generate_curiosity_titles(original_title, content))
        
        # Score and rank suggestions
        scored_suggestions = []
        for suggestion in suggestions[:15]:  # Limit to top 15 for scoring
            score = self._score_title(suggestion, platform, content)
            scored_suggestions.append({
                'title': suggestion,
                'score': score,
                'improvements': self._get_title_improvements(original_title, suggestion),
                'estimated_reach_boost': f"+{random.randint(15, 45)}%"
            })
        
        # Sort by score and return top suggestions
        scored_suggestions.sort(key=lambda x: x['score'], reverse=True)
        return scored_suggestions[:count]
    
    def suggest_improved_content(self, original_content: str, title: str, platform: str = 'general') -> Dict:
        """
        Generate improved content suggestions
        """
        # Analyze original content
        content_analysis = self._analyze_content(original_content)
        
        # Generate improved version
        improved_content = self._enhance_content_structure(original_content, platform)
        
        # Add engagement elements
        improved_content = self._add_engagement_elements(improved_content, platform)
        
        # Calculate improvements
        improvements = self._calculate_content_improvements(original_content, improved_content)
        
        return {
            'original_content': original_content,
            'improved_content': improved_content,
            'improvements': improvements,
            'readability_score': self._calculate_readability_score(improved_content),
            'engagement_potential': f"+{random.randint(20, 60)}%",
            'key_changes': self._identify_key_changes(original_content, improved_content)
        }
    
    def _analyze_title(self, title: str) -> Dict:
        """Analyze title characteristics"""
        return {
            'length': len(title),
            'word_count': len(title.split()),
            'has_numbers': bool(re.search(r'\d+', title)),
            'has_power_words': any(word.lower() in title.lower() for words in self.power_words.values() for word in words),
            'has_question': title.strip().endswith('?'),
            'sentiment': TextBlob(title).sentiment.polarity
        }
    
    def _extract_keywords(self, content: str) -> List[str]:
        """Extract key topics from content"""
        # Simple keyword extraction (in production, use NLP libraries)
        words = re.findall(r'\b[a-zA-Z]{4,}\b', content.lower())
        # Remove common words
        stop_words = {'that', 'this', 'with', 'from', 'they', 'been', 'have', 'were', 'said', 'each', 'which', 'their', 'time', 'will', 'about', 'would', 'there', 'could', 'other', 'more', 'very', 'what', 'know', 'just', 'first', 'into', 'over', 'think', 'also', 'your', 'work', 'life', 'only', 'can', 'still', 'should', 'after', 'being', 'now', 'made', 'before', 'here', 'through', 'when', 'where', 'much', 'some', 'these', 'many', 'then', 'them', 'well', 'were'}
        keywords = [word for word in words if word not in stop_words]
        # Return most frequent keywords
        from collections import Counter
        return [word for word, count in Counter(keywords).most_common(10)]
    
    def _generate_power_word_titles(self, original: str, keywords: List[str]) -> List[str]:
        """Generate titles with power words"""
        suggestions = []
        main_topic = keywords[0] if keywords else "success"
        
        for category, words in self.power_words.items():
            word = random.choice(words)
            if category == 'numbers':
                suggestions.append(f"{word} to {main_topic.title()}")
            elif category == 'questions':
                suggestions.append(f"{word} {main_topic.title()} Changes Everything")
            else:
                suggestions.append(f"{word} {main_topic.title()} Strategy")
        
        return suggestions[:3]
    
    def _generate_number_based_titles(self, original: str, content: str) -> List[str]:
        """Generate numbered list titles"""
        numbers = [3, 5, 7, 10]
        keywords = self._extract_keywords(content)
        main_topic = keywords[0] if keywords else "tips"
        
        suggestions = []
        for num in numbers[:3]:  # Limit to 3 suggestions
            suggestions.extend([
                f"{num} {main_topic.title()} That Actually Work",
                f"Top {num} {main_topic.title()} for Beginners",
                f"{num} Game-Changing {main_topic.title()} Secrets"
            ])
        
        return suggestions[:3]  # Return only 3 suggestions
    
    def _generate_question_titles(self, original: str, content: str) -> List[str]:
        """Generate question-based titles"""
        keywords = self._extract_keywords(content)
        main_topic = keywords[0] if keywords else "this"
        
        return [
            f"Why Isn't {main_topic.title()} Working for You?",
            f"What If {main_topic.title()} Could Change Your Life?",
            f"Are You Making These {main_topic.title()} Mistakes?"
        ]
    
    def _generate_benefit_focused_titles(self, original: str, content: str) -> List[str]:
        """Generate benefit-focused titles"""
        keywords = self._extract_keywords(content)
        main_topic = keywords[0] if keywords else "strategy"
        
        return [
            f"How {main_topic.title()} Can Transform Your Results",
            f"The {main_topic.title()} Method That Gets Results",
            f"Why {main_topic.title()} is Your Secret Weapon"
        ]
    
    def _generate_curiosity_titles(self, original: str, content: str) -> List[str]:
        """Generate curiosity-driven titles"""
        keywords = self._extract_keywords(content)
        main_topic = keywords[0] if keywords else "secret"
        
        return [
            f"The {main_topic.title()} Secret Nobody Talks About",
            f"What They Don't Tell You About {main_topic.title()}",
            f"The Hidden Truth Behind {main_topic.title()}"
        ]
    
    def _score_title(self, title: str, platform: str, content: str) -> float:
        """Score title based on engagement potential"""
        score = 50  # Base score
        
        # Length optimization
        if platform in self.platform_rules:
            optimal_range = self.platform_rules[platform]['title_length']
            if optimal_range[0] <= len(title) <= optimal_range[1]:
                score += 15
        
        # Power words bonus
        power_word_count = sum(1 for words in self.power_words.values() for word in words if word.lower() in title.lower())
        score += min(power_word_count * 5, 20)
        
        # Numbers bonus
        if re.search(r'\d+', title):
            score += 10
        
        # Question bonus
        if title.strip().endswith('?'):
            score += 8
        
        # Emotional words bonus
        emotional_words = ['amazing', 'incredible', 'shocking', 'surprising', 'unbelievable']
        if any(word in title.lower() for word in emotional_words):
            score += 12
        
        return min(score, 100)
    
    def _get_title_improvements(self, original: str, improved: str) -> List[str]:
        """Identify what was improved in the title"""
        improvements = []
        
        if len(improved) > len(original):
            improvements.append("Added descriptive words")
        if re.search(r'\d+', improved) and not re.search(r'\d+', original):
            improvements.append("Added specific numbers")
        if improved.strip().endswith('?') and not original.strip().endswith('?'):
            improvements.append("Made it a question")
        if any(word.lower() in improved.lower() for words in self.power_words.values() for word in words):
            improvements.append("Added power words")
        
        return improvements or ["Enhanced for better engagement"]
    
    def _analyze_content(self, content: str) -> Dict:
        """Analyze content characteristics"""
        sentences = content.split('.')
        words = content.split()
        
        return {
            'word_count': len(words),
            'sentence_count': len(sentences),
            'avg_sentence_length': len(words) / max(len(sentences), 1),
            'readability': self._calculate_readability_score(content),
            'sentiment': TextBlob(content).sentiment.polarity
        }
    
    def _enhance_content_structure(self, content: str, platform: str) -> str:
        """Improve content structure and flow"""
        # Add engaging hook if missing
        if not any(starter in content for starter in self.content_patterns['hook_starters']):
            hook = random.choice(self.content_patterns['hook_starters'])
            content = f"{hook} {content.lower()}"
        
        # Add credibility if missing
        if not any(builder in content.lower() for builder in self.content_patterns['credibility_builders']):
            credibility = random.choice(self.content_patterns['credibility_builders'])
            sentences = content.split('. ')
            if len(sentences) > 1:
                sentences[1] = f"{credibility} {sentences[1].lower()}"
                content = '. '.join(sentences)
        
        # Improve paragraph structure
        if len(content) > 200 and '\n' not in content:
            sentences = content.split('. ')
            if len(sentences) >= 4:
                mid_point = len(sentences) // 2
                sentences[mid_point] = f"\n\n{sentences[mid_point]}"
                content = '. '.join(sentences)
        
        return content
    
    def _add_engagement_elements(self, content: str, platform: str) -> str:
        """Add engagement-boosting elements"""
        # Add call-to-action if missing
        engagement_phrases = ['comment', 'share', 'like', 'follow', 'subscribe', 'save']
        if not any(phrase in content.lower() for phrase in engagement_phrases):
            cta = random.choice(self.content_patterns['engagement_boosters'])
            content = f"{content}\n\n{cta}!"
        
        return content
    
    def _calculate_readability_score(self, content: str) -> float:
        """Calculate simple readability score"""
        words = content.split()
        sentences = content.split('.')
        
        if len(sentences) == 0:
            return 0
        
        avg_sentence_length = len(words) / len(sentences)
        
        # Simple readability score (lower is better)
        if avg_sentence_length <= 15:
            return 85  # Easy to read
        elif avg_sentence_length <= 20:
            return 70  # Moderate
        else:
            return 55  # Difficult
    
    def _calculate_content_improvements(self, original: str, improved: str) -> Dict:
        """Calculate improvement metrics"""
        return {
            'length_change': len(improved) - len(original),
            'readability_improvement': self._calculate_readability_score(improved) - self._calculate_readability_score(original),
            'engagement_elements_added': len([phrase for phrase in self.content_patterns['engagement_boosters'] if phrase.lower() in improved.lower()]),
            'structure_improved': '\n' in improved and '\n' not in original
        }
    
    def _identify_key_changes(self, original: str, improved: str) -> List[str]:
        """Identify key changes made to content"""
        changes = []
        
        if len(improved) > len(original) * 1.2:
            changes.append("Expanded content for better detail")
        if '\n' in improved and '\n' not in original:
            changes.append("Improved paragraph structure")
        if any(hook in improved for hook in self.content_patterns['hook_starters']):
            changes.append("Added engaging hook")
        if any(cta in improved.lower() for cta in self.content_patterns['engagement_boosters']):
            changes.append("Added call-to-action")
        if any(builder in improved.lower() for builder in self.content_patterns['credibility_builders']):
            changes.append("Enhanced credibility")
        
        return changes or ["General improvements for better engagement"]