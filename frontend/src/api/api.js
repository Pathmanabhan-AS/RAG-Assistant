import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
});

export const checkHealth = async () => {
  const response = await api.get('/rag/health');
  return response.data;
};

export const uploadPdf = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await api.post('/rag/upload-pdf', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const askQuestion = async (documentId, question) => {
  const response = await api.post('/rag/ask', {
    document_id: documentId,
    question: question,
  });
  return response.data;
};

export default api;
