import { useState, useCallback } from 'react';
import { askQuestion } from '../api/api';

export function useChat(documentId) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || !documentId) return;

    const userMessage = { id: Date.now().toString(), role: 'user', content: text };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError('');

    try {
      const response = await askQuestion(documentId, text);
      const aiMessage = { 
        id: (Date.now() + 1).toString(), 
        role: 'ai', 
        content: response.answer,
        chunks: response.retrieved_chunks 
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to get answer.');
      // Optional: remove user message or show error inline
    } finally {
      setIsLoading(false);
    }
  }, [documentId]);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    setMessages
  };
}
