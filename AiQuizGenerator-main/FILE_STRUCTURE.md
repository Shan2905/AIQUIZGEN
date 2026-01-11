# AI Wiki Quiz Generator - File Structure

Complete file structure with descriptions.

```
ai-quiz-generator/
│
├── 📄 Configuration Files
│   ├── .env                        Environment variables (Supabase, Gemini API)
│   ├── .gitignore                  Git ignore patterns
│   ├── package.json                Node.js dependencies and scripts
│   ├── package-lock.json           Locked dependency versions
│   ├── vite.config.ts              Vite build configuration
│   ├── tailwind.config.js          Tailwind CSS configuration
│   ├── postcss.config.js           PostCSS configuration
│   ├── tsconfig.json               TypeScript root configuration
│   ├── tsconfig.app.json           TypeScript app configuration
│   ├── tsconfig.node.json          TypeScript Node configuration
│   └── eslint.config.js            ESLint configuration
│
├── 📚 Documentation
│   ├── README.md                   Main documentation (setup, API, usage)
│   ├── QUICK_START.md              5-minute quick start guide
│   ├── DEPLOYMENT.md               Production deployment guide
│   ├── TECHNICAL_DOCS.md           Architecture and technical details
│   ├── SUBMISSION.md               Assignment submission template
│   ├── PROJECT_SUMMARY.md          High-level project overview
│   └── FILE_STRUCTURE.md           This file
│
├── 🐍 Backend (Python/FastAPI)
│   └── backend/
│       ├── main.py                 FastAPI app with 3 endpoints
│       │                           - GET /
│       │                           - POST /generate_quiz
│       │                           - GET /history
│       │                           - GET /quiz/{id}
│       │
│       ├── database.py             Supabase client initialization
│       │                           - get_supabase() function
│       │
│       ├── models.py               Pydantic data models
│       │                           - Question model
│       │                           - QuizOutput model
│       │
│       ├── scraper.py              Wikipedia scraper
│       │                           - scrape_wikipedia(url) function
│       │                           - HTML cleaning
│       │                           - Content truncation
│       │
│       ├── llm_quiz_generator.py  Gemini LLM integration
│       │                           - LangChain setup
│       │                           - JsonOutputParser
│       │                           - generate_quiz(title, content)
│       │
│       ├── requirements.txt        Python dependencies
│       │                           - fastapi
│       │                           - uvicorn
│       │                           - beautifulsoup4
│       │                           - langchain-*
│       │                           - supabase
│       │                           - pydantic
│       │
│       ├── .env.example            Environment variables template
│       └── setup.sh                Backend setup automation script
│
├── ⚛️ Frontend (React/TypeScript)
│   ├── src/                        Main React application
│   │   ├── App.tsx                 Root component with tab navigation
│   │   ├── main.tsx                React DOM render entry point
│   │   ├── index.css               Global styles (Tailwind imports)
│   │   └── vite-env.d.ts           Vite type declarations
│   │
│   └── frontend/src/               Component library
│       │
│       ├── components/             Reusable UI components
│       │   ├── QuizDisplay.jsx     Interactive quiz component
│       │   │                       - Question rendering
│       │   │                       - Answer selection
│       │   │                       - Score calculation
│       │   │                       - Explanation toggle
│       │   │
│       │   ├── HistoryTable.jsx    Quiz history table
│       │   │                       - Responsive table
│       │   │                       - View quiz action
│       │   │                       - Date formatting
│       │   │
│       │   └── Modal.jsx           Modal overlay component
│       │                           - Backdrop
│       │                           - Close button
│       │                           - Scrollable content
│       │
│       ├── tabs/                   Main application tabs
│       │   ├── GenerateQuizTab.jsx Quiz generation interface
│       │   │                       - URL input form
│       │   │                       - Loading states
│       │   │                       - Error handling
│       │   │                       - QuizDisplay integration
│       │   │
│       │   └── HistoryTab.jsx      History browsing interface
│       │                           - History fetching
│       │                           - HistoryTable display
│       │                           - Modal management
│       │                           - Refresh functionality
│       │
│       └── services/               API integration
│           └── api.js              Backend API client
│                                   - generateQuiz(url)
│                                   - getHistory()
│                                   - getQuiz(id)
│
├── 🗄️ Database (Supabase)
│   └── supabase/
│       └── migrations/
│           └── [timestamp]_create_quizzes_table.sql
│                                   - quizzes table schema
│                                   - RLS policies
│                                   - Indexes
│
├── 🏗️ Build Output
│   └── dist/                       Production build (generated)
│       ├── index.html              Built HTML
│       └── assets/                 Built CSS/JS
│
└── 📦 Dependencies
    └── node_modules/               Node.js packages (gitignored)
```

## File Counts

### Backend (Python)
- Source files: 5 (.py)
- Configuration: 2 (.txt, .example)
- Total lines: ~400 LOC

### Frontend (React)
- Components: 3 (.jsx)
- Tabs: 2 (.jsx)
- Services: 1 (.js)
- Main app: 2 (.tsx)
- Total lines: ~600 LOC

### Documentation
- Markdown files: 7 (.md)
- Total pages: 100+

### Configuration
- Config files: 11
- Build configs: 5

## Key File Responsibilities

### Backend Core Files

| File | Purpose | Key Functions |
|------|---------|---------------|
| `main.py` | API endpoints | `generate_quiz_endpoint()`, `get_history()`, `get_quiz()` |
| `database.py` | DB connection | `get_supabase()` |
| `models.py` | Data validation | `Question`, `QuizOutput` |
| `scraper.py` | Web scraping | `scrape_wikipedia()` |
| `llm_quiz_generator.py` | AI generation | `generate_quiz()` |

### Frontend Core Files

| File | Purpose | Key Features |
|------|---------|--------------|
| `App.tsx` | Root component | Tab navigation, layout |
| `GenerateQuizTab.jsx` | Quiz generation | Form, API calls, display |
| `HistoryTab.jsx` | History view | Fetching, table, modal |
| `QuizDisplay.jsx` | Quiz interface | Questions, scoring, explanations |
| `api.js` | API client | HTTP requests to backend |

## Import Hierarchy

### Backend
```
main.py
  ├── imports database.get_supabase
  ├── imports scraper.scrape_wikipedia
  └── imports llm_quiz_generator.generate_quiz
      └── imports models.QuizOutput
```

### Frontend
```
src/App.tsx
  ├── imports frontend/tabs/GenerateQuizTab
  │     └── imports components/QuizDisplay
  │           └── uses lucide-react icons
  └── imports frontend/tabs/HistoryTab
        ├── imports components/HistoryTable
        └── imports components/Modal
              └── imports components/QuizDisplay
```

## Environment Variables

### Backend (.env)
```env
GEMINI_API_KEY        # Google AI Studio API key
SUPABASE_URL          # Supabase project URL
SUPABASE_KEY          # Supabase anon key
```

### Frontend (.env)
```env
VITE_API_URL          # Backend API URL (optional, defaults to localhost:8000)
VITE_SUPABASE_URL     # Supabase URL for frontend (if needed)
VITE_SUPABASE_ANON_KEY # Supabase key for frontend (if needed)
```

## Build Artifacts

### Development
- `node_modules/` - NPM packages
- `backend/venv/` - Python virtual environment
- `backend/__pycache__/` - Python bytecode

### Production
- `dist/` - Built frontend (HTML, CSS, JS)
- `dist/assets/` - Hashed static assets

## File Sizes (Approximate)

| Category | Size |
|----------|------|
| Backend source | ~15 KB |
| Frontend source | ~25 KB |
| Documentation | ~100 KB |
| node_modules | ~150 MB |
| venv | ~50 MB |
| dist (built) | ~200 KB |

## Critical Files (Don't Delete!)

### Backend
- ✅ `main.py` - API server
- ✅ `requirements.txt` - Dependencies
- ✅ `database.py` - DB connection

### Frontend
- ✅ `src/App.tsx` - Root component
- ✅ `package.json` - Dependencies
- ✅ `vite.config.ts` - Build config

### Database
- ✅ Supabase migration - Table schema

## Optional Files (Can Regenerate)

- `dist/` - Built by `npm run build`
- `node_modules/` - Installed by `npm install`
- `backend/venv/` - Created by `python -m venv venv`
- `backend/__pycache__/` - Generated by Python

## Files to Never Commit

- ❌ `.env` - Contains secrets
- ❌ `node_modules/` - Large, regenerable
- ❌ `venv/` - Large, regenerable
- ❌ `dist/` - Built artifact
- ❌ `*.pyc` - Python bytecode
- ❌ `__pycache__/` - Python cache

## Quick Navigation

### To Run Backend
```bash
cd backend
source venv/bin/activate
python main.py
```

### To Run Frontend
```bash
npm run dev
```

### To Build Production
```bash
npm run build
```

### To View Docs
```bash
# Open in browser
README.md           # Main docs
QUICK_START.md      # Quick setup
DEPLOYMENT.md       # Deploy guide
```

---

**Total Project Files**: ~50 source files
**Total Lines of Code**: ~1000 LOC (excluding dependencies)
**Documentation**: 7 comprehensive markdown files
