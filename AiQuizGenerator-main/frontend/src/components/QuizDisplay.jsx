import { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

function QuizDisplay({ quiz }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showExplanations, setShowExplanations] = useState(false);

  const handleAnswerSelect = (questionIndex, optionIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: optionIndex,
    });
  };

  const calculateScore = () => {
    let correct = 0;
    quiz.questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct_answer) {
        correct++;
      }
    });
    return correct;
  };

  const allAnswered = Object.keys(selectedAnswers).length === quiz.questions.length;
  const score = allAnswered ? calculateScore() : null;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">{quiz.title}</h2>
        <p className="text-gray-700 leading-relaxed">{quiz.summary}</p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Entities</h3>
        <div className="flex flex-wrap gap-2">
          {quiz.key_entities.map((entity, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
            >
              {entity}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Related Topics</h3>
        <div className="flex flex-wrap gap-2">
          {quiz.related_topics.map((topic, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">Quiz Questions</h3>
          {allAnswered && (
            <div className="text-lg font-semibold text-blue-600">
              Score: {score} / {quiz.questions.length}
            </div>
          )}
        </div>

        {quiz.questions.map((question, qIndex) => (
          <div key={qIndex} className="bg-white rounded-lg shadow p-6">
            <p className="font-semibold text-gray-900 mb-4">
              {qIndex + 1}. {question.question}
            </p>

            <div className="space-y-2">
              {question.options.map((option, oIndex) => {
                const isSelected = selectedAnswers[qIndex] === oIndex;
                const isCorrect = oIndex === question.correct_answer;
                const showResult = allAnswered && showExplanations;

                let optionClass = 'border-2 border-gray-300 hover:border-blue-400';
                if (isSelected && !showResult) {
                  optionClass = 'border-2 border-blue-500 bg-blue-50';
                } else if (showResult) {
                  if (isCorrect) {
                    optionClass = 'border-2 border-green-500 bg-green-50';
                  } else if (isSelected && !isCorrect) {
                    optionClass = 'border-2 border-red-500 bg-red-50';
                  } else {
                    optionClass = 'border-2 border-gray-300';
                  }
                }

                return (
                  <label
                    key={oIndex}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition ${optionClass}`}
                  >
                    <input
                      type="radio"
                      name={`question-${qIndex}`}
                      checked={isSelected}
                      onChange={() => handleAnswerSelect(qIndex, oIndex)}
                      className="mr-3"
                    />
                    <span className="flex-1">{option}</span>
                    {showResult && isCorrect && (
                      <CheckCircle className="text-green-600 ml-2" size={20} />
                    )}
                    {showResult && isSelected && !isCorrect && (
                      <XCircle className="text-red-600 ml-2" size={20} />
                    )}
                  </label>
                );
              })}
            </div>

            {showExplanations && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm text-gray-700">
                  <strong>Explanation:</strong> {question.explanation}
                </p>
              </div>
            )}
          </div>
        ))}

        {allAnswered && (
          <button
            onClick={() => setShowExplanations(!showExplanations)}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
          >
            {showExplanations ? 'Hide' : 'Show'} Answers & Explanations
          </button>
        )}
      </div>
    </div>
  );
}

export default QuizDisplay;
