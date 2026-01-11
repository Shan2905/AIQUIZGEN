# AI Wiki Quiz Generator

Transform Wikipedia articles into engaging educational quizzes using AI. This full-stack application scrapes Wikipedia content and uses Google's Gemini LLM to generate comprehensive multiple-choice quizzes with explanations, summaries, key entities, and related topics.

---

## 🚀 Features

* 🤖 **AI-Powered Quiz Generation**: Uses Gemini 1.5 Flash via LangChain to create educational quizzes
* 📚 **Wikipedia Integration**: Scrapes and processes Wikipedia articles automatically
* 💾 **Quiz History**: Stores all generated quizzes in Supabase database
* 🎨 **Beautiful UI**: Modern React interface with Tailwind CSS
* 📊 **Interactive Quizzes**: Take quizzes, see scores, and view explanations
* 🔄 **Caching**: Prevents duplicate quiz generation for the same URL

---
DEMO VIDEO [ https://drive.google.com/file/d/1et8BBZl8nzfLxF5JSMPpLD3-mB7BWx0r/view?usp=sharing ]

## 🛠️ Tech Stack

### Backend

* Python 3.10+
* FastAPI – Modern, fast web framework
* LangChain + Gemini – AI-powered quiz generation
* BeautifulSoup4 – Wikipedia scraping
* Supabase – PostgreSQL database with real-time capabilities
* Pydantic – Data validation and schemas

### Frontend

* React 18 – UI library
* Vite – Fast build tool
* Tailwind CSS – Utility-first styling
* Lucide React – Icon set

---

## 📁 Project Structure

```
ai-quiz-generator/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── database.py             # Supabase client setup
│   ├── models.py               # Pydantic schemas
│   ├── scraper.py              # Wikipedia scraper
│   ├── llm_quiz_generator.py   # Gemini LLM integration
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

---

## ⚙️ Setup Instructions

### Prerequisites

* Python 3.10+
* Node.js 18+
* Gemini API Key (Google AI Studio)
* Supabase account (free tier supported)

---

## 🔧 Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
```

Create `.env` file:

```
GEMINI_API_KEY=your_gemini_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
```

Start backend:

```bash
python main.py
```

Backend runs on:

```
http://127.0.0.1:8000
```

---

## 🎨 Frontend Setup

```bash
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 🔌 API Endpoints

### POST `/generate_quiz`

Generate a quiz from a Wikipedia article.

Request:

```json
{
  "url": "https://en.wikipedia.org/wiki/Python_(programming_language)"
}
```

---

### GET `/history`

Retrieve all generated quizzes.

---

### GET `/quiz/{quiz_id}`

Fetch a quiz by ID.

---

## 🗄️ Database Schema

**quizzes table**

* `id` (UUID)
* `url` (TEXT, unique)
* `title` (TEXT)
* `date_generated` (TIMESTAMPTZ)
* `scraped_content` (TEXT)
* `full_quiz_data` (JSONB)
* `created_at` (TIMESTAMPTZ)

---

## 🚀 Deployment

### Backend

* Can be deployed on platforms like **Render**
* Configure environment variables securely

### Frontend (Vercel)

* Framework: **Vite + React**
* Environment variable:

  ```
  VITE_API_URL=<backend-url>
  ```

---

## 🧪 Usage

### Generate a Quiz

1. Open the **Generate Quiz** tab
2. Paste a Wikipedia article URL
3. Click **Generate Quiz**
4. Wait 10–20 seconds for AI processing

### Take the Quiz

* Answer MCQs
* View score and explanations

### Quiz History

* View previously generated quizzes
* Retake quizzes anytime

---

## 🌐 Sample Wikipedia URLs

* [https://en.wikipedia.org/wiki/Python_(programming_language)](https://en.wikipedia.org/wiki/Python_%28programming_language%29)
* [https://en.wikipedia.org/wiki/Artificial_intelligence](https://en.wikipedia.org/wiki/Artificial_intelligence)
* [https://en.wikipedia.org/wiki/World_War_II](https://en.wikipedia.org/wiki/World_War_II)
* [https://en.wikipedia.org/wiki/Climate_change](https://en.wikipedia.org/wiki/Climate_change)
* [https://en.wikipedia.org/wiki/Quantum_mechanics](https://en.wikipedia.org/wiki/Quantum_mechanics)

---

## 🔍 Key Highlights

### AI Quiz Generation

* Gemini 1.5 Flash with structured JSON output
* 5–7 MCQs per quiz
* Detailed explanations and learning context

### Intelligent Caching

* Prevents duplicate quiz generation
* Saves API cost and improves speed

### Security

* Supabase Row Level Security (RLS)
* Input validation for Wikipedia URLs
* Robust error handling

---

## 🛠️ Troubleshooting

**Backend Issues**

* Ensure Python 3.10+
* Verify environment variables
* Check Supabase credentials

**Quiz Generation Fails**

* Validate Gemini API key
* Ensure Wikipedia article has sufficient content

**Frontend Issues**

* Confirm backend is running
* Check CORS and API URL configuration

---

## 📜 License

MIT License — free to use for educational purposes.

---

## 🌍 Live Application

**Vercel Deployment:**
👉 [https://ai-quiz-generator-swart.vercel.app/](https://ai-quiz-generator-swart.vercel.app/)

---

Built with ❤️ for **DeepKlarity Assignment**
