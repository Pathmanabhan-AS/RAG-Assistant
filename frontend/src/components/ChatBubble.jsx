import { motion } from 'framer-motion';
import { User, Sparkles, Layers } from 'lucide-react';
import clsx from 'clsx';

export default function ChatBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={clsx(
        "flex w-full mb-8",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div className={clsx(
        "flex max-w-[85%] sm:max-w-[75%] gap-4",
        isUser ? "flex-row-reverse" : "flex-row"
      )}>
        {/* Avatar */}
        <div className="flex-shrink-0 mt-1">
          {isUser ? (
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-panel-border">
              <User className="w-4 h-4 text-gray-300" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center border border-accent/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]">
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
          )}
        </div>

        {/* Message Content */}
        <div className="flex flex-col gap-2">
          <div className={clsx(
            "px-5 py-4 rounded-2xl text-[15px] leading-relaxed font-serif",
            isUser 
              ? "bg-white/10 text-gray-100 border border-panel-border rounded-tr-sm" 
              : "bg-transparent text-gray-200"
          )}>
            {message.content}
          </div>

          {/* Metadata Badges */}
          {!isUser && message.chunks && (
            <div className="flex items-center gap-2 mt-1 px-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-panel-border text-xs text-gray-400 font-sans">
                <Layers className="w-3 h-3" />
                <span>{message.chunks} chunks analyzed</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
