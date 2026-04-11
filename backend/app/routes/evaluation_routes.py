from fastapi import APIRouter, HTTPException, Body
from pydantic import BaseModel, Field
from typing import List
from app.services.evaluation_engine import evaluate_response

router = APIRouter()

class EvaluateAnswerRequest(BaseModel):
    role: str
    question: str
    answer: str
    duration_seconds: int

    model_config = {
        "json_schema_extra": {
            "examples": [
                {
                    "role": "Full Stack Developer",
                    "question": "Explain SQL vs NoSQL",
                    "answer": "SQL is relational and NoSQL is non-relational. SQL uses tables.",
                    "duration_seconds": 45
                }
            ]
        }
    }

class EvaluateAnswerResponse(BaseModel):
    score: int
    confidence: int
    keyword_match_score: int
    filler_word_count: int
    pause_count: int
    sentiment: str
    feedback: List[str]

@router.post("/evaluate-answer", response_model=EvaluateAnswerResponse)
def evaluate_answer(data: EvaluateAnswerRequest = Body(...)):
    if data.duration_seconds < 0:
        raise HTTPException(status_code=400, detail="duration_seconds cannot be negative")
        
    # We allow empty answers to be evaluated as '0' score natively in the engine, so no strict length boundary unless None
    if data.answer is None:
        raise HTTPException(status_code=400, detail="Answer string cannot be null")
        
    results = evaluate_response(
        role=data.role,
        question=data.question,
        answer=data.answer,
        duration_seconds=data.duration_seconds
    )
    
    return EvaluateAnswerResponse(**results)
