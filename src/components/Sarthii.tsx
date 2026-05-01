import { useState, useEffect, useRef } from 'react';
import { BrainCircuit, Loader2, Sparkles, Send } from 'lucide-react';
import { getCareerAdviceStream } from '../services/geminiService';
import { LogicPoints } from './LogicPoints';
import { motion } from 'motion/react';
import { HistoryItem, ExamType } from '../types';

interface SarthiiProps {
  onTimeSaved: (minutes: number) => void;
  onSaveHistory: (query: string, response: string) => void;
  loadedItem: HistoryItem | null;
  selectedExam: ExamType;
}

export function Sarthii({ onTimeSaved, onSaveHistory, loadedItem, selectedExam }: SarthiiProps) {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    if (isLoading) {
      scrollToBottom();
    }
  }, [response, isLoading]);

  useEffect(() => {
    if (loadedItem && loadedItem.type === 'sarthii') {
      setInput(loadedItem.query);
      setResponse(loadedItem.response);
    }
  }, [loadedItem]);

  useEffect(() => {
    const text = input.toLowerCase();
    if (text.includes('interview')) {
      setSuggestion("Tip: Mention the specific role or industry for tailored interview advice.");
    } else if (text.includes('resume') || text.includes('cv')) {
      setSuggestion("Tip: Highlight your current experience level for better resume advice.");
    } else if (text.includes('burnout') || text.includes('stress') || text.includes('anxiety') || text.includes('overwhelmed')) {
      setSuggestion("I hear you. Take a deep breath. Feel free to share as much as you're comfortable with.");
    } else if (text.includes('salary') || text.includes('negotiat')) {
      setSuggestion("Tip: Mention your location or industry for more accurate negotiation strategies.");
    } else {
      setSuggestion('');
    }
    if (error) setError('');
  }, [input]);

  const validateInput = (text: string) => {
    if (text.trim().length < 15) {
      return "Please share a bit more detail so I can give you meaningful advice.";
    }
    return "";
  };

  const handleSubmit = async () => {
    const validationError = validateInput(input);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    if (!input.trim()) return;
    setIsLoading(true);
    setResponse(''); // Clear previous response
    
    try {
      let fullResponse = '';
      const stream = getCareerAdviceStream(input, selectedExam);
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        setResponse(fullResponse);
      }
      
      onSaveHistory(input, fullResponse);
      onTimeSaved(30); // Assume 30 mins saved per career/mental doubt
    } catch (err) {
      setResponse("Error: Could not process request.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full gap-2 px-1">
      {/* Output Section */}
      <div 
        ref={scrollRef}
        className="w-full flex-1 overflow-y-auto p-4 sm:p-6 glass glass-emerald rounded-[1.5rem] sm:rounded-[2rem] relative group"
      >
        {/* Subtle emerald glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] pointer-events-none group-hover:bg-emerald-500/10 transition-all duration-700" />
        
        {response ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
          >
            <LogicPoints content={response} />
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="w-2 h-5 bg-emerald-500 rounded-full inline-block ml-1 align-middle"
              />
            )}
          </motion.div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center space-y-6 text-zinc-500">
            <div className="w-16 h-16 rounded-2xl bg-zinc-800/30 flex items-center justify-center border border-white/5 animate-pulse">
              <Sparkles className="w-8 h-8 text-emerald-500/40" />
            </div>
            <div className="flex flex-col items-center space-y-2">
              <p className="font-mono text-sm tracking-[0.3em] uppercase opacity-40">Ready to Guide</p>
              <p className="text-base font-medium opacity-20">Share your thoughts with Sarthii</p>
            </div>
          </div>
        )}
      </div>

      {/* Input Section */}
      <div className="w-full flex flex-col relative group shrink-0 mb-1">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-indigo-500/10 rounded-[1.5rem] blur-lg opacity-0 group-focus-within:opacity-100 transition duration-1000"></div>
        
        <div className="relative w-full glass bg-zinc-950/90 rounded-[1rem] p-1.5 sm:p-2 shadow-2xl border-white/5 transition-all focus-within:border-emerald-500/40 focus-within:ring-2 focus-within:ring-emerald-500/10">
          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (error) setError('');
            }}
            placeholder="Talk to Sarthii..."
            className="w-full bg-transparent text-zinc-100 placeholder-zinc-700 focus:outline-none resize-none font-sans text-xs sm:text-sm leading-relaxed min-h-[30px] max-h-[60px] py-1"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                handleSubmit();
              }
            }}
          />

          <div className="mt-1 pb-0.5 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {error || suggestion ? (
                <p className={`text-[10px] sm:text-[11px] font-semibold tracking-wide truncate max-w-[100px] sm:max-w-xs ${error ? 'text-red-400/80' : 'text-emerald-400/80'}`}>
                  {error || suggestion}
                </p>
              ) : (
                <div className="flex items-center space-x-1.5 opacity-35">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">Active</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2 sm:space-x-3">
              <span className="text-[10px] text-zinc-700 font-bold font-mono hidden md:inline-block tracking-tighter">
                CTRL + ENTER
              </span>
              <button
                onClick={handleSubmit}
                disabled={isLoading || !input.trim()}
                className={`flex items-center space-x-1.5 sm:space-x-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[11px] tracking-widest transition-all ${
                  isLoading || !input.trim()
                  ? 'bg-zinc-800/30 text-zinc-600'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20'
                }`}
              >
                {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : (
                  <>
                    <BrainCircuit className="w-3 h-3 sm:w-3.5 h-3.5" />
                    <span>ADVISE</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
