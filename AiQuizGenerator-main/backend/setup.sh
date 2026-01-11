#!/bin/bash

echo "🚀 Setting up AI Wiki Quiz Generator Backend..."

if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
else
    echo "✓ Virtual environment already exists"
fi

echo "🔧 Activating virtual environment..."
source venv/bin/activate

echo "📥 Installing dependencies..."
pip install -r requirements.txt

if [ ! -f ".env" ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "⚠️  Please edit .env and add your credentials:"
    echo "   - GEMINI_API_KEY"
    echo "   - SUPABASE_URL"
    echo "   - SUPABASE_KEY"
else
    echo "✓ .env file already exists"
fi

echo ""
echo "✅ Backend setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env with your credentials"
echo "2. Run: source backend/venv/bin/activate"
echo "3. Run: python backend/main.py"
echo ""
