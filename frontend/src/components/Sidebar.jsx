import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Copy, CheckCircle2, Plus, ChevronLeft, ChevronRight, Hash } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';

export default function Sidebar({ documentId, documentName }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleCopy = () => {
    navigator.clipboard.writeText(documentId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 320 }}
      className="relative h-full flex flex-col border-r border-panel-border bg-black/20 backdrop-blur-md"
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-8 w-6 h-6 rounded-full bg-panel border border-panel-border flex items-center justify-center text-gray-400 hover:text-white transition-colors z-10"
      >
        {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      {/* Header */}
      <div className="p-6 border-b border-panel-border">
        <button
          onClick={() => navigate('/')}
          className={clsx(
            "w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-panel-border hover:bg-white/5 transition-colors",
            isCollapsed && "px-0"
          )}
        >
          <Plus className="w-4 h-4 text-gray-300" />
          {!isCollapsed && <span className="font-medium text-sm text-gray-300">New Chat</span>}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4 text-accent" />
          </div>
          {!isCollapsed && (
            <div className="min-w-0">
              <h3 className="text-sm font-medium text-white truncate">{documentName || 'Unknown Document'}</h3>
              <p className="text-xs text-gray-500">Active context</p>
            </div>
          )}
        </div>

        {!isCollapsed && (
          <div className="space-y-2">
            <div className="text-xs font-semibold tracking-wider text-gray-500 uppercase mb-3">Document Info</div>
            
            <div className="p-3 rounded-lg bg-white/5 border border-panel-border">
              <div className="flex items-center gap-2 mb-1.5">
                <Hash className="w-3 h-3 text-gray-400" />
                <span className="text-xs text-gray-400 font-medium">Document ID</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <code className="text-xs text-gray-300 truncate">{documentId}</code>
                <button
                  onClick={handleCopy}
                  className="p-1.5 rounded-md hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                  title="Copy ID"
                >
                  {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-panel-border">
        <div className={clsx("flex items-center", isCollapsed ? "justify-center" : "gap-3")}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent to-purple-500 shrink-0" />
          {!isCollapsed && (
            <div>
              <div className="text-sm font-medium text-white">RAG Engine</div>
              <div className="text-xs text-gray-500">v1.0.0</div>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
