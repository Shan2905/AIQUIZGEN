const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export const generateQuiz = async (url) => {
  const response = await fetch(`${API_BASE_URL}/generate_quiz`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to generate quiz');
  }

  return response.json();
};

export const getHistory = async () => {
  const response = await fetch(`${API_BASE_URL}/history`);

  if (!response.ok) {
    throw new Error('Failed to fetch history');
  }

  return response.json();
};

export const getQuiz = async (id) => {
  const response = await fetch(`${API_BASE_URL}/quiz/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch quiz');
  }

  return response.json();
};
