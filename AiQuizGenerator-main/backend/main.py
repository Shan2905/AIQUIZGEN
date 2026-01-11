from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
from typing import List, Dict, Any
import json

from database import get_supabase
from scraper import scrape_wikipedia
from llm_quiz_generator import generate_quiz

app = FastAPI(title="AI Wiki Quiz Generator")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class GenerateQuizRequest(BaseModel):
    url: str


class QuizHistoryItem(BaseModel):
    id: str
    url: str
    title: str
    date_generated: str


@app.get("/")
async def root():
    return {"message": "AI Wiki Quiz Generator API", "status": "running"}


@app.post("/generate_quiz")
async def generate_quiz_endpoint(request: GenerateQuizRequest):
    url = request.url.strip()

    if not url.startswith('https://en.wikipedia.org/wiki/'):
        raise HTTPException(
            status_code=400,
            detail="Invalid URL. Must be an English Wikipedia article URL."
        )

    try:
        supabase = get_supabase()

        existing = supabase.table('quizzes').select('*').eq('url', url).execute()
        if existing.data and len(existing.data) > 0:
            quiz_data = existing.data[0]['full_quiz_data']
            return quiz_data

        title, content = scrape_wikipedia(url)

        quiz = generate_quiz(title, content)

        quiz_dict = quiz.model_dump()

        insert_data = {
            'url': url,
            'title': title,
            'date_generated': datetime.utcnow().isoformat(),
            'scraped_content': content,
            'full_quiz_data': quiz_dict
        }

        result = supabase.table('quizzes').insert(insert_data).execute()

        return quiz_dict

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@app.get("/history")
async def get_history():
    try:
        supabase = get_supabase()

        result = supabase.table('quizzes').select(
            'id, url, title, date_generated'
        ).order('date_generated', desc=True).execute()

        return result.data

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch history: {str(e)}")


@app.get("/quiz/{quiz_id}")
async def get_quiz(quiz_id: str):
    try:
        supabase = get_supabase()

        result = supabase.table('quizzes').select('*').eq('id', quiz_id).execute()

        if not result.data or len(result.data) == 0:
            raise HTTPException(status_code=404, detail="Quiz not found")

        quiz_data = result.data[0]

        return {
            'id': quiz_data['id'],
            'url': quiz_data['url'],
            'title': quiz_data['title'],
            'date_generated': quiz_data['date_generated'],
            'quiz': quiz_data['full_quiz_data']
        }

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch quiz: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
