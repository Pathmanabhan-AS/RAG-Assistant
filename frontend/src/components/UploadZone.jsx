import { motion } from 'framer-motion';
import { UploadCloud, FileText, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';
import Spinner from './Spinner';

export default function UploadZone({
  isDragging,
  file,
  isUploading,
  uploadData,
  onDragOver,
  onDragLeave,
  onDrop,
  onFileSelect,
  onUpload
}) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={clsx(
          "relative overflow-hidden group border-2 border-dashed rounded-3xl p-12 transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer bg-panel backdrop-blur-xl",
          isDragging 
            ? "border-accent bg-accent/5 shadow-[0_0_40px_rgba(99,102,241,0.2)]" 
            : "border-panel-border hover:border-gray-500 hover:bg-white/[0.04]",
          uploadData && "border-green-500/50 bg-green-500/5"
        )}
      >
        <input
          type="file"
          accept="application/pdf"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          onChange={onFileSelect}
          disabled={isUploading || uploadData}
        />

        {uploadData ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
              <CheckCircle2 className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-xl font-medium text-white mb-2">Ready to Chat</h3>
            <p className="text-gray-400">Processed {uploadData.chunks_stored} chunks from {uploadData.document_name}</p>
          </motion.div>
        ) : file ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center z-20"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mb-6">
              <FileText className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-xl font-medium text-white mb-2 line-clamp-1 px-4">{file.name}</h3>
            <p className="text-gray-400 mb-8">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUpload();
              }}
              disabled={isUploading}
              className="relative z-20 flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-accent hover:bg-indigo-400 text-white font-medium transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUploading ? (
                <>
                  <Spinner size={18} className="text-white" />
                  <span>Processing...</span>
                </>
              ) : (
                <span>Upload & Process</span>
              )}
            </button>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center pointer-events-none">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
              <UploadCloud className="w-10 h-10 text-gray-400 group-hover:text-accent transition-colors" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">Upload your document</h3>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Drag and drop your PDF here, or click to browse. We'll extract the text and prepare it for AI analysis.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
