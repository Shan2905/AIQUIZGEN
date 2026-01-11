import { useState, useEffect } from 'react';
import { Loader2, RefreshCw, History } from 'lucide-react';
import { getHistory, getQuiz } from '../services/api';
import HistoryTable from '../components/HistoryTable';
import Modal from '../components/Modal';
import QuizDisplay from '../components/QuizDisplay';

function HistoryTab() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loadingQuiz, setLoadingQuiz] = useState(false);

  const fetchHistory = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await getHistory();
      setHistory(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleViewDetails = async (id) => {
    setLoadingQuiz(true);
    setModalOpen(true);

    try {
      const data = await getQuiz(id);
      setSelectedQuiz(data.quiz);
    } catch (err) {
      setError(err.message);
      setModalOpen(false);
    } finally {
      setLoadingQuiz(false);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedQuiz(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <History className="text-blue-600 mr-2" size={24} />
          <h2 className="text-2xl font-bold text-gray-900">Quiz History</h2>
        </div>
        <button
          onClick={fetchHistory}
          disabled={loading}
          className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition disabled:bg-gray-400"
        >
          <RefreshCw className={`mr-2 ${loading ? 'animate-spin' : ''}`} size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <Loader2 className="animate-spin mx-auto text-blue-600 mb-4" size={48} />
          <p className="text-gray-700">Loading history...</p>
        </div>
      ) : (
        <HistoryTable history={history} onViewDetails={handleViewDetails} />
      )}

      <Modal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        title={selectedQuiz ? selectedQuiz.title : 'Quiz Details'}
      >
        {loadingQuiz ? (
          <div className="text-center py-8">
            <Loader2 className="animate-spin mx-auto text-blue-600 mb-4" size={48} />
            <p className="text-gray-700">Loading quiz...</p>
          </div>
        ) : selectedQuiz ? (
          <QuizDisplay quiz={selectedQuiz} />
        ) : null}
      </Modal>
    </div>
  );
}

export default HistoryTab;
