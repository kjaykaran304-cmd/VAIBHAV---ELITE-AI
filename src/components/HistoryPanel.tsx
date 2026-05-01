import { X, Terminal, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HistoryItem } from '../types';

interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
}

export function HistoryPanel({ isOpen, onClose, history, onSelect }: HistoryPanelProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-zinc-950/80 backdrop-blur-2xl border-l border-white/10 shadow-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="text-xl font-bold text-zinc-100 tracking-tight">Search History</h2>
              <button
                onClick={onClose}
                className="p-2 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {history.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-600 space-y-3">
                  <span className="font-mono text-sm uppercase tracking-widest">[ NO HISTORY ]</span>
                </div>
              ) : (
                history.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onSelect(item)}
                    className="w-full text-left p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all group backdrop-blur-sm"
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      {item.type === 'vidwan' ? (
                        <Terminal className="w-4 h-4 text-indigo-400" />
                      ) : (
                        <BrainCircuit className="w-4 h-4 text-emerald-400" />
                      )}
                      <span className="text-sm font-mono text-zinc-500 uppercase tracking-wider font-bold">
                        {item.type === 'vidwan' ? 'Vidwan' : 'Sarthii'}
                      </span>
                      <span className="text-xs text-zinc-600 ml-auto font-medium">
                        {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-base text-zinc-300 line-clamp-2 leading-relaxed">
                      {item.query}
                    </p>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
