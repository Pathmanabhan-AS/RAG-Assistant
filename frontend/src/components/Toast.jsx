import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle } from 'lucide-react';

export default function Toast({ message, type = 'error', onClose }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl border border-panel-border bg-[#12121a]/90 backdrop-blur-md"
        >
          {type === 'error' ? (
            <AlertCircle className="text-red-500 w-5 h-5" />
          ) : (
            <CheckCircle className="text-green-500 w-5 h-5" />
          )}
          <span className="text-sm font-medium text-gray-200">{message}</span>
          {onClose && (
            <button onClick={onClose} className="ml-4 text-gray-500 hover:text-white transition-colors">
              &times;
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
