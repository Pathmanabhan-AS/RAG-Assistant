import { useEffect, useRef, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, ArrowRight } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import ChatBubble from '../components/ChatBubble';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';
import { useChat } from '../hooks/useChat';

const SUGGESTIONS = [
  "What is the main topic of this document?",
  "Can you summarize the key findings?",
  "What are the action items mentioned?"
];

export default function ChatPage() {
  const { documentId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const documentName = location.state?.documentName || 'Document';
  
  const { messages, isLoading, error, sendMessage } = useChat(documentId);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  
  useEffect(() => {
    if (!documentId) {
      navigate('/');
    }
  }, [documentId, navigate]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar documentId={documentId} documentName={documentName} />
      
      <main className="flex-1 flex flex-col relative z-0">
        {/* Chat Thread */}
        <div className="flex-1 overflow-y-auto px-6 py-8">
          <div className="max-w-3xl mx-auto w-full">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center mt-32 text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                  <span className="text-3xl">👋</span>
                </div>
                <h2 className="text-2xl font-semibold text-white mb-2">Hello! Let's analyze your document.</h2>
                <p className="text-gray-400 mb-10 max-w-md">
                  I've processed the text and am ready to answer your questions based entirely on the uploaded content.
                </p>
                
                <div className="flex flex-col gap-3 w-full max-w-md">
                  {SUGGESTIONS.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => sendMessage(suggestion)}
                      className="flex items-center justify-between p-4 rounded-xl border border-panel-border bg-panel hover:bg-white/10 transition-colors text-left group"
                    >
                      <span className="text-sm text-gray-300 group-hover:text-white">{suggestion}</span>
                      <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-accent transition-colors" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="pt-4 pb-20">
                {messages.map((msg) => (
                  <ChatBubble key={msg.id} message={msg} />
                ))}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex w-full justify-start mb-8"
                  >
                    <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-transparent border border-panel-border/50 text-gray-400">
                      <Spinner size={16} />
                      <span className="text-sm font-medium">Analyzing document chunks...</span>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-6 bg-gradient-to-t from-background via-background to-transparent pt-10">
          <div className="max-w-3xl mx-auto relative">
            <form onSubmit={handleSubmit} className="relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask a question about the document..."
                className="w-full bg-white/5 border border-panel-border rounded-2xl pl-5 pr-14 py-4 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 resize-none overflow-hidden transition-all"
                rows={1}
                style={{ minHeight: '56px', maxHeight: '150px' }}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2.5 top-2.5 p-2 rounded-xl bg-accent text-white hover:bg-indigo-500 transition-colors disabled:opacity-50 disabled:hover:bg-accent group shadow-[0_0_15px_rgba(99,102,241,0.3)] disabled:shadow-none"
              >
                <Send className="w-4 h-4 -ml-0.5 mt-0.5 group-hover:scale-110 transition-transform" />
              </button>
            </form>
            <div className="text-center mt-3">
              <span className="text-xs text-gray-500">
                Press <kbd className="px-1.5 py-0.5 rounded-md bg-white/10 font-sans">Enter</kbd> to send
              </span>
            </div>
          </div>
        </div>
      </main>
      
      <Toast message={error} type="error" />
    </div>
  );
}
