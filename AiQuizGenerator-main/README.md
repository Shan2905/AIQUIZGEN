# AI Wiki Quiz Generator

Transform Wikipedia articles into engaging educational quizzes using AI. This full-stack application scrapes Wikipedia content and uses Google's Gemini LLM to generate comprehensive multiple-choice quizzes with explanations, summaries, key entities, and related topics.

## Features

- 🤖 **AI-Powered Quiz Generation**: Uses Gemini 1.5 Flash via LangChain to create educational quizzes
- 📚 **Wikipedia Integration**: Scrapes and processes Wikipedia articles automatically
- 💾 **Quiz History**: Stores all generated quizzes in Supabase database
- 🎨 **Beautiful UI**: Modern React interface with Tailwind CSS
- 📊 **Interactive Quizzes**: Take quizzes, see scores, and view explanations
- 🔄 **Caching**: Prevents duplicate quiz generation for the same URL

## Tech Stack

### Backend
- **Python 3.10+**
- **FastAPI**: Modern, fast web framework
- **LangChain + Gemini**: AI-powered quiz generation
- **BeautifulSoup4**: Wikipedia scraping
- **Supabase**: PostgreSQL database with real-time capabilities
- **Pydantic**: Data validation and schemas

### Frontend
- **React 18**: UI library
- **Vite**: Fast build tool
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Beautiful icons

## Project Structure

```
ai-quiz-generator/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── database.py             # Supabase client setup
│   ├── models.py               # Pydantic schemas
│   ├── scraper.py              # Wikipedia scraper
│   ├── llm_quiz_generator.py  # Gemini LLM integration
│   ├── requirements.txt        # Python dependencies
│   └── .env.example            # Environment variables template
├── frontend/
│   └── src/
│       ├── components/         # React components
│       ├── tabs/               # Tab views
│       └── services/           # API client
├── src/                        # Main React app
└── README.md
```

## Setup Instructions

### Prerequisites

1. **Python 3.10+** installed
2. **Node.js 18+** and npm installed
3. **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/app/apikey)
4. **Supabase Account** (free tier works perfectly)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
GEMINI_API_KEY=your_gemini_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
```

5. The database schema is automatically created via Supabase migration

6. Start the backend server:
```bash
python main.py
```

Backend will run on `http://127.0.0.1:8000`

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment (optional):
Create `.env` with:
```env
VITE_API_URL=http://127.0.0.1:8000
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## API Endpoints

### POST /generate_quiz
Generate a new quiz from a Wikipedia URL.

**Request Body:**
```json
{
  "url": "https://en.wikipedia.org/wiki/Python_(programming_language)"
}
```

**Response:**
```json
{
  "title": "Python (programming language)",
  "summary": "Python is a high-level, interpreted programming language...",
  "questions": [
    {
      "question": "What year was Python first released?",
      "options": ["1989", "1991", "1995", "2000"],
      "correct_answer": 1,
      "explanation": "Python was first released in 1991 by Guido van Rossum."
    }
  ],
  "key_entities": ["Guido van Rossum", "PSF", "CPython"],
  "related_topics": ["Software Development", "Programming Languages", "Open Source"]
}
```

### GET /history
Retrieve all generated quizzes.

**Response:**
```json
[
  {
    "id": "uuid",
    "url": "https://en.wikipedia.org/wiki/...",
    "title": "Article Title",
    "date_generated": "2024-11-06T12:00:00Z"
  }
]
```

### GET /quiz/{quiz_id}
Get a specific quiz by ID.

**Response:**
```json
{
  "id": "uuid",
  "url": "https://en.wikipedia.org/wiki/...",
  "title": "Article Title",
  "date_generated": "2024-11-06T12:00:00Z",
  "quiz": { /* full quiz data */ }
}
```

## Database Schema

### quizzes table
- `id` (UUID): Primary key
- `url` (TEXT): Wikipedia article URL (unique)
- `title` (TEXT): Article title
- `date_generated` (TIMESTAMPTZ): Quiz creation timestamp
- `scraped_content` (TEXT): Original Wikipedia content
- `full_quiz_data` (JSONB): Complete quiz data
- `created_at` (TIMESTAMPTZ): Record creation time

## Deployment

### Backend Deployment (Render)

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Configure:
   - Build Command: `pip install -r backend/requirements.txt`
   - Start Command: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables:
   - `GEMINI_API_KEY`
   - `SUPABASE_URL`
   - `SUPABASE_KEY`

### Frontend Deployment (Vercel)

1. Import your GitHub repository
2. Configure:
   - Framework Preset: Vite
   - Root Directory: `.` (or leave default)
3. Add environment variable:
   - `VITE_API_URL`: Your Render backend URL

## Usage

1. **Generate a Quiz**:
   - Navigate to the "Generate Quiz" tab
   - Paste a Wikipedia article URL (must be en.wikipedia.org)
   - Click "Generate Quiz"
   - Wait 10-20 seconds for AI processing

2. **Take the Quiz**:
   - Select answers for each question
   - Click "Show Answers & Explanations" to see results
   - View your score and learn from explanations

3. **View History**:
   - Switch to the "History" tab
   - See all previously generated quizzes
   - Click "View Quiz" to retake any quiz

## Sample Wikipedia URLs

- https://en.wikipedia.org/wiki/Python_(programming_language)
- https://en.wikipedia.org/wiki/Artificial_intelligence
- https://en.wikipedia.org/wiki/World_War_II
- https://en.wikipedia.org/wiki/Climate_change
- https://en.wikipedia.org/wiki/Quantum_mechanics

## Key Features Explained

### AI Quiz Generation
- Uses Gemini 1.5 Flash model with structured JSON output
- Generates 5-7 MCQs with 4 options each
- Provides detailed explanations for learning
- Extracts key entities and suggests related topics

### Intelligent Caching
- Checks database before scraping/generating
- Returns cached quiz if URL already processed
- Saves API costs and improves response time

### Security
- Row Level Security (RLS) enabled on Supabase
- Public read/write policies for demo purposes
- Input validation for Wikipedia URLs
- Error handling for failed requests

## Troubleshooting

**Backend won't start:**
- Check Python version: `python --version` (need 3.10+)
- Verify all environment variables are set
- Check Supabase credentials are correct

**Quiz generation fails:**
- Verify Gemini API key is valid
- Check Wikipedia URL is accessible
- Article might be too short (min 200 chars needed)

**Frontend can't connect:**
- Verify backend is running on port 8000
- Check CORS settings if deploying to different domains
- Update VITE_API_URL in .env

## License

MIT License - Feel free to use for educational purposes.

## Demo Video

[Insert Loom video link here]

## Live Links

- **Frontend**: [Vercel deployment URL]
- **Backend API**: [Render deployment URL]
- **GitHub Repository**: [Your repo link]

---

Built with ❤️ for DeepKlarity Assignment
