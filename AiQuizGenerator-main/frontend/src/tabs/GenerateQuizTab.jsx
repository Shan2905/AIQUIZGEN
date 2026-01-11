import { useState } from 'react';
import { Loader2, BookOpen } from 'lucide-react';
import { generateQuiz } from '../services/api';
import QuizDisplay from '../components/QuizDisplay';

function GenerateQuizTab() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [quiz, setQuiz] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setQuiz(null);
    setLoading(true);

    try {
      const quizData = await generateQuiz(url);
      setQuiz(quizData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-4">
          <BookOpen className="text-blue-600 mr-2" size={24} />
          <h2 className="text-2xl font-bold text-gray-900">Generate Quiz from Wikipedia</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
              Wikipedia Article URL
            </label>
            <input
              type="url"
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://en.wikipedia.org/wiki/Python_(programming_language)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              disabled={loading}
            />
          </div>

          {error && (
            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2" size={20} />
                Generating Quiz...
              </>
            ) : (
              'Generate Quiz'
            )}
          </button>
        </form>
      </div>

      {loading && (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <Loader2 className="animate-spin mx-auto text-blue-600 mb-4" size={48} />
          <p className="text-gray-700 font-medium">
            Scraping Wikipedia and generating your quiz...
          </p>
          <p className="text-gray-500 text-sm mt-2">This may take 10-20 seconds</p>
        </div>
      )}

      {quiz && <QuizDisplay quiz={quiz} />}
    </div>
  );
}

export default GenerateQuizTab;
