from pydantic import BaseModel, Field
from typing import List


class Question(BaseModel):
    question: str
    options: List[str] = Field(..., min_length=4, max_length=4)
    correct_answer: int = Field(..., ge=0, le=3)
    explanation: str


class QuizOutput(BaseModel):
    title: str
    summary: str
    questions: List[Question] = Field(..., min_length=5, max_length=10)
    key_entities: List[str] = Field(..., min_length=5, max_length=10)
    related_topics: List[str] = Field(..., min_length=3, max_length=5)
