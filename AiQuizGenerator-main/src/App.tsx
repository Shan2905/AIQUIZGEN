import { useState } from 'react';
import GenerateQuizTab from '../frontend/src/tabs/GenerateQuizTab';
import HistoryTab from '../frontend/src/tabs/HistoryTab';
import { BookOpen, History } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('generate');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI Wiki Quiz Generator
          </h1>
          <p className="text-gray-600">
            Transform Wikipedia articles into engaging educational quizzes
          </p>
        </header>

        <div className="mb-6">
          <div className="flex border-b border-gray-300">
            <button
              onClick={() => setActiveTab('generate')}
              className={`flex items-center px-6 py-3 font-medium transition ${
                activeTab === 'generate'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <BookOpen className="mr-2" size={20} />
              Generate Quiz
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center px-6 py-3 font-medium transition ${
                activeTab === 'history'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <History className="mr-2" size={20} />
              History
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {activeTab === 'generate' ? <GenerateQuizTab /> : <HistoryTab />}
        </div>
      </div>
    </div>
  );
}

export default App;
