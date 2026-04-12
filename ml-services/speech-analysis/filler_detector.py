import re
from typing import Dict, Any

FILLER_WORDS = ["um", "uh", "like", "you know", "actually", "basically", "so", "right"]

def detect_fillers(transcribed_text: str) -> Dict[str, Any]:
    """
    Detects and counts filler words in a transcribed text string.
    Feature 5C.
    """
    if not transcribed_text or not isinstance(transcribed_text, str):
        return {
            "total_fillers": 0,
            "filler_frequency": 0.0,
            "repeated_fillers": 0,
            "details": {}
        }

    text = transcribed_text.lower()
    
    # Count total words for frequency calculation
    total_words = len(re.findall(r'\b\w+\b', text))
    
    details = {}
    total_fillers = 0
    repeated_fillers = 0

    for filler in FILLER_WORDS:
        # Search for exact whole word/phrase matches ignoring surrounding punctuation
        pattern = r'\b' + re.escape(filler) + r'\b'
        matches = re.findall(pattern, text)
        count = len(matches)
        
        if count > 0:
            details[filler] = count
            total_fillers += count
            # Count how many times the user repeated the same filler word
            if count > 1:
                repeated_fillers += (count - 1)

    filler_frequency = (total_fillers / total_words) if total_words > 0 else 0.0

    return {
        "total_fillers": total_fillers,
        "filler_frequency": round(filler_frequency, 4),
        "repeated_fillers": repeated_fillers,
        "details": details
    }

if __name__ == "__main__":
    print("--- Test 1: No fillers ---")
    print(detect_fillers("I am a software engineer with three years of experience."))
    
    print("\n--- Test 2: Repeated fillers ---")
    print(detect_fillers("Um, I basically think that, like, you know, we should basically scale out."))
