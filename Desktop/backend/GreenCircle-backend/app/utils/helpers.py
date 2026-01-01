"""
Helper utility functions
"""
import re
from typing import List, Dict, Any, Optional
from datetime import datetime
import hashlib


def sanitize_input(text: str) -> str:
    """Sanitize user input text"""
    if not text:
        return ""

    # Remove excessive whitespace
    text = re.sub(r'\s+', ' ', text.strip())

    # Remove potentially harmful characters (basic sanitization)
    text = re.sub(r'[<>"\']', '', text)

    return text


def extract_numbers(text: str) -> List[float]:
    """Extract numbers from text"""
    pattern = r'\d+\.?\d*'
    matches = re.findall(pattern, text)
    return [float(match) for match in matches]


def calculate_percentage_reduction(current: float, target: float) -> float:
    """Calculate percentage reduction needed"""
    if current <= 0:
        return 0.0
    return max(0.0, (current - target) / current * 100)


def format_carbon_value(value: float, unit: str = "kg CO2") -> str:
    """Format carbon footprint values for display"""
    if value >= 1000:
        return f"{value / 1000:.1f} tonnes {unit.replace('kg', 'tonnes')}"
    else:
        return f"{value:.1f} {unit}"


def generate_conversation_summary(messages: List[Dict[str, str]]) -> str:
    """Generate a summary of conversation for context"""
    user_messages = [msg["content"] for msg in messages if msg["role"] == "user"]

    if not user_messages:
        return "No user messages in conversation"

    # Simple summary based on recent messages
    recent_messages = user_messages[-3:] if len(user_messages) > 3 else user_messages
    return " ".join(recent_messages)


def create_hash(text: str) -> str:
    """Create a hash of text for caching or identification"""
    return hashlib.md5(text.encode()).hexdigest()


def parse_user_location(location_text: str) -> Dict[str, str]:
    """Parse user location text into components"""
    if not location_text:
        return {}

    # Simple parsing - can be enhanced with geocoding APIs
    parts = [part.strip() for part in location_text.split(',')]

    result = {}
    if len(parts) >= 1:
        result['city'] = parts[0]
    if len(parts) >= 2:
        result['state_province'] = parts[1]
    if len(parts) >= 3:
        result['country'] = parts[2]

    return result


def validate_email(email: str) -> bool:
    """Validate email format"""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))


def get_time_based_greeting() -> str:
    """Get time-appropriate greeting"""
    hour = datetime.now().hour

    if 5 <= hour < 12:
        return "Good morning"
    elif 12 <= hour < 17:
        return "Good afternoon"
    elif 17 <= hour < 22:
        return "Good evening"
    else:
        return "Hello"


def categorize_carbon_activity(text: str) -> Optional[str]:
    """Categorize text into carbon footprint categories"""
    text_lower = text.lower()

    transportation_keywords = ['car', 'drive', 'flight', 'plane', 'bus', 'train', 'bike', 'walk', 'commute', 'travel']
    energy_keywords = ['electricity', 'gas', 'heating', 'cooling', 'power', 'energy', 'solar', 'wind']
    food_keywords = ['food', 'eat', 'meat', 'vegetarian', 'vegan', 'diet', 'cook', 'restaurant']
    waste_keywords = ['waste', 'recycle', 'compost', 'trash', 'garbage', 'landfill', 'packaging']

    if any(keyword in text_lower for keyword in transportation_keywords):
        return 'transportation'
    elif any(keyword in text_lower for keyword in energy_keywords):
        return 'energy'
    elif any(keyword in text_lower for keyword in food_keywords):
        return 'food'
    elif any(keyword in text_lower for keyword in waste_keywords):
        return 'waste'

    return None