from typing import List, Dict, Any

def detect_pauses(pause_durations: List[float]) -> Dict[str, Any]:
    """
    Analyzes pause durations (in seconds) to extract speech flow metrics.
    pause_durations should be a list of float values representing silence intervals.
    Feature 5C.
    """
    if not pause_durations:
        return {
            "pause_count": 0,
            "long_pauses": 0,
            "longest_pause": 0.0,
            "silence_detected": False
        }

    pause_count = len(pause_durations)
    longest_pause = max(pause_durations)
    
    # Count how many pauses exceed the 2-second threshold
    long_pauses = sum(1 for p in pause_durations if p > 2.0)
    
    # Continuous silence threshold (e.g., more than 10 seconds empty)
    silence_detected = longest_pause >= 10.0

    return {
        "pause_count": pause_count,
        "long_pauses": long_pauses,
        "longest_pause": round(longest_pause, 2),
        "silence_detected": silence_detected
    }

if __name__ == "__main__":
    print("--- Test 1: Empty (no pauses) ---")
    print(detect_pauses([]))
    
    print("\n--- Test 2: Multiple pauses with one > 2 sec ---")
    print(detect_pauses([0.5, 2.5, 1.0, 3.2]))
    
    print("\n--- Test 3: Continuous silence ---")
    print(detect_pauses([15.0, 1.0]))
