# Quick Start Guide - AI Wiki Quiz Generator

Get the app running in 5 minutes!

## Prerequisites

- Python 3.10+ installed
- Node.js 18+ installed
- Gemini API key ([Get one here](https://aistudio.google.com/app/apikey))

## Step 1: Clone and Setup (2 min)

```bash
cd ai-wiki-quiz-generator

cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ..

npm install
```

## Step 2: Configure Environment (1 min)

Create `.env` in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
SUPABASE_URL=https://abbngxmuggvwwpkuvops.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Note**: Supabase credentials are already configured. Just add your Gemini API key!

## Step 3: Run Backend (30 sec)

```bash
cd backend
source venv/bin/activate
python main.py
```

Backend runs on: http://127.0.0.1:8000

## Step 4: Run Frontend (30 sec)

In a new terminal:

```bash
npm run dev
```

Frontend runs on: http://localhost:5173

## Step 5: Test It! (1 min)

1. Open http://localhost:5173
2. Enter: `https://en.wikipedia.org/wiki/Python_(programming_language)`
3. Click "Generate Quiz"
4. Wait 15-20 seconds
5. Take the quiz!

## Common Commands

### Backend

```bash
cd backend
source venv/bin/activate
python main.py
```

### Frontend

```bash
npm run dev
npm run build
npm run preview
```

### Linting

```bash
npm run lint
```

## Test URLs

Try these Wikipedia articles:

```
https://en.wikipedia.org/wiki/Python_(programming_language)
https://en.wikipedia.org/wiki/Artificial_intelligence
https://en.wikipedia.org/wiki/React_(JavaScript_library)
https://en.wikipedia.org/wiki/World_War_II
https://en.wikipedia.org/wiki/Climate_change
https://en.wikipedia.org/wiki/Machine_learning
```

## Troubleshooting

**Backend won't start?**
```bash
Check Python version: python3 --version
Should be 3.10 or higher
```

**Frontend won't start?**
```bash
Check Node version: node --version
Should be 18 or higher
```

**Quiz generation fails?**
- Check Gemini API key is correct
- Verify Wikipedia URL is en.wikipedia.org
- Check backend terminal for errors

**Can't connect to database?**
- Verify Supabase credentials in .env
- Check internet connection

## Next Steps

- 📖 Read [README.md](./README.md) for full documentation
- 🚀 Check [DEPLOYMENT.md](./DEPLOYMENT.md) for production deployment
- 🔧 Review [TECHNICAL_DOCS.md](./TECHNICAL_DOCS.md) for architecture details

## Need Help?

1. Check the error message in terminal
2. Review README.md troubleshooting section
3. Verify all environment variables are set
4. Ensure all dependencies are installed

---

**Happy Quiz Generating! 🎓**
