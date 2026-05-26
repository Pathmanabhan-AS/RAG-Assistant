import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import UploadZone from '../components/UploadZone';
import Toast from '../components/Toast';
import { useUpload } from '../hooks/useUpload';
import { checkHealth } from '../api/api';
import { ServerOff } from 'lucide-react';

export default function UploadPage() {
  const uploadState = useUpload();
  const [serverError, setServerError] = useState(false);

  useEffect(() => {
    checkHealth().catch(() => setServerError(true));
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative">
      {serverError && (
        <div className="absolute top-6 flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          <ServerOff className="w-4 h-4" />
          <span>Cannot connect to backend server. Make sure it's running on port 8000.</span>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 z-10"
      >
        <div className="inline-block mb-4 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300 tracking-wide uppercase">
          RAG Intelligence
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          Ask anything.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-400">
            From any document.
          </span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto font-serif">
          Upload your PDFs and let our advanced Retrieval-Augmented Generation engine find the answers you need in seconds.
        </p>
      </motion.div>

      <div className="w-full z-10">
        <UploadZone {...uploadState} />
      </div>

      <Toast 
        message={uploadState.error} 
        type="error" 
        onClose={() => uploadState.reset()} 
      />
      
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}
