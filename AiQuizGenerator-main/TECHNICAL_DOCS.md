# Technical Documentation - AI Wiki Quiz Generator

## Architecture Overview

### System Architecture

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   React     │         │   FastAPI    │         │  Supabase   │
│   Frontend  │◄───────►│   Backend    │◄───────►│  PostgreSQL │
│   (Vercel)  │  HTTP   │   (Render)   │  REST   │             │
└─────────────┘         └──────────────┘         └─────────────┘
                               │
                               │ API Calls
                               ▼
                        ┌──────────────┐
                        │   Gemini AI  │
                        │   (Google)   │
                        └──────────────┘
                               │
                               │ Scrape
                               ▼
                        ┌──────────────┐
                        │  Wikipedia   │
                        │   Article    │
                        └──────────────┘
```

## Backend Architecture

### Technology Stack

- **Framework**: FastAPI 0.109.0
- **Server**: Uvicorn (ASGI server)
- **LLM**: Google Gemini 1.5 Flash
- **LLM Framework**: LangChain
- **Web Scraping**: BeautifulSoup4 + Requests
- **Database Client**: Supabase Python SDK
- **Validation**: Pydantic 2.5.3
- **Environment**: Python 3.10+

### API Endpoints

#### 1. Root Endpoint
```http
GET /
```
**Purpose**: Health check and API info
**Response**:
```json
{
  "message": "AI Wiki Quiz Generator API",
  "status": "running"
}
```

#### 2. Generate Quiz
```http
POST /generate_quiz
Content-Type: application/json
```
**Request Body**:
```json
{
  "url": "https://en.wikipedia.org/wiki/Article_Name"
}
```
**Response**: QuizOutput (see Data Models)
**Status Codes**:
- 200: Success
- 400: Invalid URL or scraping error
- 500: Internal server error

**Processing Flow**:
1. Validate Wikipedia URL format
2. Check database for existing quiz (cache)
3. Scrape Wikipedia article
4. Generate quiz using Gemini
5. Store in database
6. Return quiz data

#### 3. Get History
```http
GET /history
```
**Response**:
```json
[
  {
    "id": "uuid-string",
    "url": "https://en.wikipedia.org/wiki/...",
    "title": "Article Title",
    "date_generated": "2024-11-06T12:00:00Z"
  }
]
```
**Status Codes**:
- 200: Success
- 500: Database error

#### 4. Get Quiz by ID
```http
GET /quiz/{quiz_id}
```
**Response**:
```json
{
  "id": "uuid-string",
  "url": "https://en.wikipedia.org/wiki/...",
  "title": "Article Title",
  "date_generated": "2024-11-06T12:00:00Z",
  "quiz": { /* QuizOutput */ }
}
```
**Status Codes**:
- 200: Success
- 404: Quiz not found
- 500: Database error

### Data Models

#### Question (Pydantic)
```python
class Question(BaseModel):
    question: str
    options: List[str]  # Length: 4
    correct_answer: int  # Range: 0-3
    explanation: str
```

#### QuizOutput (Pydantic)
```python
class QuizOutput(BaseModel):
    title: str
    summary: str
    questions: List[Question]  # Length: 5-10
    key_entities: List[str]  # Length: 5-10
    related_topics: List[str]  # Length: 3-5
```

### Wikipedia Scraper

**File**: `backend/scraper.py`

**Function**: `scrape_wikipedia(url: str) -> Tuple[str, str]`

**Process**:
1. Validate URL is en.wikipedia.org
2. Send GET request with user agent
3. Parse HTML with BeautifulSoup
4. Extract title from `#firstHeading`
5. Extract content from `#mw-content-text`
6. Remove elements: `<sup>`, `<table>`, `<figure>`, `<style>`, `<script>`
7. Extract all `<p>` tag text
8. Clean whitespace
9. Truncate to 15,000 characters
10. Validate minimum 200 characters

**Error Handling**:
- Invalid URL format
- Network timeouts (10s)
- Missing title/content
- Content too short

### LLM Quiz Generator

**File**: `backend/llm_quiz_generator.py`

**Model**: Gemini 1.5 Flash
**Temperature**: 0.7
**Output**: Structured JSON via JsonOutputParser

**Prompt Template**:
```
You are an expert educator creating engaging educational content.

Based on the Wikipedia article titled "{title}" with the following content:

{content}

Generate a comprehensive quiz following these exact requirements:

1. Create 5-7 multiple choice questions (MCQs)
   - Each question must have exactly 4 options
   - The correct_answer field must be the index (0-3) of the correct option
   - Each question must have a clear explanation

2. Provide a concise summary (2-3 sentences) of the article

3. List 5-10 key entities mentioned in the article

4. List 3-5 related topics that readers might find interesting

Output ONLY valid JSON matching this exact schema:
{format_instructions}
```

**Chain Architecture**:
```python
chain = prompt | llm | JsonOutputParser(QuizOutput)
```

**Benefits**:
- Enforced structure via Pydantic
- Type safety
- Automatic validation
- Retry logic on malformed JSON

### Database Layer

**File**: `backend/database.py`

**Client**: Supabase Python SDK

**Connection**:
```python
supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
```

**Table**: `quizzes`

**Schema**:
```sql
CREATE TABLE quizzes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  url text UNIQUE NOT NULL,
  title text NOT NULL,
  date_generated timestamptz DEFAULT now() NOT NULL,
  scraped_content text,
  full_quiz_data jsonb NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);
```

**Indexes**:
- Primary key on `id`
- Unique index on `url`
- B-tree index on `date_generated DESC`

**RLS Policies**:
```sql
CREATE POLICY "Anyone can view quizzes"
  ON quizzes FOR SELECT TO public USING (true);

CREATE POLICY "Anyone can create quizzes"
  ON quizzes FOR INSERT TO public WITH CHECK (true);
```

## Frontend Architecture

### Technology Stack

- **Framework**: React 18.3.1
- **Build Tool**: Vite 5.4.2
- **Styling**: Tailwind CSS 3.4.1
- **Icons**: Lucide React 0.344.0
- **Language**: TypeScript 5.5.3

### Component Hierarchy

```
App.tsx
├── GenerateQuizTab
│   ├── QuizDisplay
│   │   └── Individual question cards
│   └── Form + Error handling
└── HistoryTab
    ├── HistoryTable
    │   └── Table rows with actions
    └── Modal
        └── QuizDisplay (reused)
```

### State Management

**App Level**:
- `activeTab`: 'generate' | 'history'

**GenerateQuizTab**:
- `url`: string (input)
- `loading`: boolean
- `error`: string
- `quiz`: QuizOutput | null

**HistoryTab**:
- `history`: HistoryItem[]
- `loading`: boolean
- `error`: string
- `selectedQuiz`: QuizOutput | null
- `modalOpen`: boolean
- `loadingQuiz`: boolean

**QuizDisplay**:
- `selectedAnswers`: Record<number, number>
- `showExplanations`: boolean

### API Service Layer

**File**: `frontend/src/services/api.js`

**Functions**:
- `generateQuiz(url)`: POST to /generate_quiz
- `getHistory()`: GET from /history
- `getQuiz(id)`: GET from /quiz/{id}

**Configuration**:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
```

### Component Details

#### QuizDisplay Component

**Purpose**: Interactive quiz interface with scoring

**Features**:
- Radio button selection for answers
- Score calculation (correct/total)
- Toggle explanations
- Visual feedback (green=correct, red=wrong)
- Summary and metadata display

**State Flow**:
1. User selects answers → `selectedAnswers` updates
2. All answered → Calculate score
3. Click "Show Explanations" → Toggle visibility
4. Visual indicators appear (checkmarks, X marks)

#### HistoryTable Component

**Purpose**: Display all generated quizzes in a table

**Features**:
- Responsive table design
- Date formatting
- External link to Wikipedia
- "View Quiz" action button
- Empty state handling

#### Modal Component

**Purpose**: Overlay for viewing historical quizzes

**Features**:
- Backdrop click to close
- Close button
- Scrollable content
- Responsive sizing
- Smooth transitions

### Styling Approach

**Design System**:
- Primary color: Blue (blue-600, blue-700)
- Success: Green (green-500, green-600)
- Error: Red (red-500, red-600)
- Neutral: Gray scale

**Layout**:
- Container max-width: 4xl (896px)
- Spacing: 8px base unit
- Border radius: lg (0.5rem)
- Shadows: Standard Tailwind shadows

**Responsive Breakpoints**:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

**Key Patterns**:
- Cards with shadow for content grouping
- Hover states on interactive elements
- Loading spinners for async operations
- Toast-style error messages
- Smooth transitions (150-300ms)

## Data Flow

### Quiz Generation Flow

```
User enters URL
    ↓
Frontend validation
    ↓
POST /generate_quiz
    ↓
Backend validates URL
    ↓
Check database for existing quiz
    ↓
[If not exists]
    ↓
Scrape Wikipedia
    ↓
Clean and truncate content
    ↓
Build LangChain prompt
    ↓
Call Gemini API
    ↓
Parse JSON response
    ↓
Validate with Pydantic
    ↓
Store in Supabase
    ↓
Return quiz data
    ↓
Frontend displays quiz
```

### History View Flow

```
User clicks History tab
    ↓
GET /history
    ↓
Supabase query (SELECT id, url, title, date_generated)
    ↓
Order by date_generated DESC
    ↓
Return array
    ↓
Frontend renders table
    ↓
User clicks "View Quiz"
    ↓
GET /quiz/{id}
    ↓
Supabase query (SELECT *)
    ↓
Return full quiz data
    ↓
Open modal
    ↓
Display quiz in modal
```

## Error Handling

### Backend Errors

**Scraping Errors**:
- Invalid URL format → 400
- Network timeout → 400
- Missing content → 400
- Content too short → 400

**LLM Errors**:
- API key invalid → 500
- Rate limit exceeded → 500
- Malformed JSON → 500 (with retry)
- Validation failure → 500

**Database Errors**:
- Connection failure → 500
- Duplicate URL → Returns existing quiz
- Query error → 500

### Frontend Errors

**Network Errors**:
- Display user-friendly message
- Maintain form state
- Allow retry

**Validation Errors**:
- Inline validation on URL input
- Clear error messages

**Loading States**:
- Spinner during generation
- Disabled buttons
- Loading skeleton for history

## Performance Optimization

### Backend

1. **Caching**: Check database before scraping/generation
2. **Content Truncation**: Limit to 15k chars for faster processing
3. **Async Processing**: FastAPI async endpoints
4. **Connection Pooling**: Supabase client reuse

### Frontend

1. **Code Splitting**: React lazy loading (if needed)
2. **Memoization**: Avoid unnecessary re-renders
3. **Debouncing**: Input validation (if implemented)
4. **Optimistic Updates**: Show loading immediately

### Database

1. **Indexes**: On frequently queried columns
2. **JSONB Storage**: Flexible, indexed storage
3. **Unique Constraint**: Prevent duplicates
4. **Selective Queries**: Only fetch needed columns

## Security Considerations

### Backend

1. **Environment Variables**: All secrets in .env
2. **Input Validation**: Pydantic models
3. **URL Validation**: Only en.wikipedia.org
4. **CORS**: Restricted origins
5. **Error Messages**: No sensitive info leaked

### Frontend

1. **XSS Prevention**: React's built-in escaping
2. **HTTPS Only**: Enforce in production
3. **No Client Secrets**: Only public Supabase key
4. **Input Sanitization**: Validate URLs

### Database

1. **RLS Enabled**: Row Level Security on
2. **Public Policies**: Appropriate for demo app
3. **No SQL Injection**: Supabase client handles escaping
4. **Timestamping**: Audit trail with created_at

## Deployment Architecture

### Render (Backend)

**Region**: US East (adjustable)
**Instance**: Free tier (512MB RAM, 0.1 CPU)
**Auto-Deploy**: On git push
**Health Checks**: Root endpoint (/)
**Environment**: Production Python 3.10

### Vercel (Frontend)

**Region**: Global CDN
**Build**: npm run build
**Framework**: Vite preset
**Auto-Deploy**: On git push
**Edge Network**: Automatic

### Supabase (Database)

**Region**: US East (configured)
**Instance**: Free tier
**Backups**: Automatic daily
**Monitoring**: Dashboard available

## Monitoring and Logging

### Backend Logs (Render)

- Request/response logs
- Error stack traces
- Performance metrics
- Deployment logs

### Frontend Logs (Vercel)

- Build logs
- Runtime errors (if any)
- Analytics (optional)

### Database Logs (Supabase)

- Query performance
- Connection statistics
- Error logs

## Testing Strategy

### Backend Testing

```bash
pytest backend/tests/
```

**Test Cases**:
- Scraper with valid/invalid URLs
- LLM output validation
- Database operations
- API endpoint responses
- Error handling

### Frontend Testing

```bash
npm run test
```

**Test Cases**:
- Component rendering
- User interactions
- API integration
- Error states
- Responsive design

### Integration Testing

**Manual Tests**:
1. Generate quiz end-to-end
2. View history
3. View historical quiz
4. Error scenarios
5. Mobile responsiveness

## Maintenance

### Regular Tasks

1. **Update Dependencies**:
   ```bash
   pip install -U -r requirements.txt
   npm update
   ```

2. **Monitor Logs**: Check Render/Vercel dashboards

3. **Database Cleanup**: Archive old quizzes if needed

4. **API Limits**: Monitor Gemini usage

### Troubleshooting

**Common Issues**:

1. **Render Spin-down**: First request slow (free tier)
   - Solution: Upgrade or accept delay

2. **CORS Errors**: Frontend can't reach backend
   - Solution: Update CORS origins in main.py

3. **Gemini Rate Limit**: Too many requests
   - Solution: Implement rate limiting or caching

4. **Database Connection**: Supabase timeout
   - Solution: Check credentials, restart instance

## Cost Analysis

### Current (Free Tier)

- Render: $0/month (750 hours free)
- Vercel: $0/month (100GB bandwidth)
- Supabase: $0/month (500MB database)
- Gemini: $0/month (60 req/min free)

**Total**: $0/month

### Scaling (Paid Tier)

- Render: $7/month (Starter)
- Vercel: $20/month (Pro)
- Supabase: $25/month (Pro)
- Gemini: Pay-as-you-go

**Total**: ~$52/month for production-ready

## Future Enhancements

### Short Term

1. User authentication (Supabase Auth)
2. Rate limiting
3. Quiz sharing links
4. Export to PDF
5. Difficulty levels

### Long Term

1. Multi-language support
2. Custom question count
3. Quiz analytics
4. Team collaboration
5. Premium features

---

**Last Updated**: November 6, 2024
**Version**: 1.0.0
**Author**: [Your Name]
