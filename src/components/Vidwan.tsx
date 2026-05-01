import { useState, useEffect, useRef } from 'react';
import { Send, Loader2, ImagePlus, X, BrainCircuit } from 'lucide-react';
import { solveProblemStream } from '../services/geminiService';
import { LogicPoints } from './LogicPoints';
import { motion } from 'motion/react';
import { HistoryItem, ExamType } from '../types';
import { CropModal } from './CropModal';

interface VidwanProps {
  onTimeSaved: (minutes: number) => void;
  onSaveHistory: (query: string, response: string) => void;
  loadedItem: HistoryItem | null;
  selectedExam: ExamType;
}

export function Vidwan({ onTimeSaved, onSaveHistory, loadedItem, selectedExam }: VidwanProps) {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState<{ data: string; mimeType: string; url: string } | null>(null);
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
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

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPendingImage(reader.result as string);
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const handleCropComplete = (croppedImage: string) => {
    const base64Data = croppedImage.split(',')[1];
    setSelectedImage({
      data: base64Data,
      mimeType: 'image/jpeg',
      url: croppedImage
    });
    setPendingImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCropCancel = () => {
    setPendingImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  useEffect(() => {
    if (loadedItem && loadedItem.type === 'vidwan') {
      setInput(loadedItem.query);
      setResponse(loadedItem.response);
    }
  }, [loadedItem]);

  const validateInput = (text: string) => {
    if (text.trim().length < 10) {
      return "Please provide a more detailed problem description.";
    }
    
    const doubleDollarCount = (text.match(/\$\$/g) || []).length;
    if (doubleDollarCount % 2 !== 0) {
      return "Unclosed LaTeX block math delimiter ($$).";
    }

    const textWithoutDoubleDollars = text.replace(/\$\$/g, '');
    const singleDollarCount = (textWithoutDoubleDollars.match(/\$/g) || []).length;
    if (singleDollarCount % 2 !== 0) {
      return "Unclosed LaTeX inline math delimiter ($).";
    }

    const begins = (text.match(/\\begin\{[^}]+\}/g) || []).length;
    const ends = (text.match(/\\end\{[^}]+\}/g) || []).length;
    if (begins !== ends) {
      return "Mismatched \\begin{} and \\end{} LaTeX tags.";
    }

    return "";
  };

  const handleSubmit = async () => {
    const validationError = validateInput(input);
    // If there's an image, we can ignore the "too short" error, but we should still catch LaTeX errors.
    if (validationError && (!selectedImage || validationError !== "Please provide a more detailed problem description.")) {
      setError(validationError);
      return;
    }
    setError('');
    if (!input.trim() && !selectedImage) return;
    setIsLoading(true);
    setResponse(''); // Clear previous response
    
    try {
      let fullResponse = '';
      const stream = solveProblemStream(input || "Solve this problem based on the image:", selectedExam, selectedImage ? { data: selectedImage.data, mimeType: selectedImage.mimeType } : undefined);
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        setResponse(fullResponse);
      }
      
      onSaveHistory(input || "Image Query", fullResponse);
      onTimeSaved(15); // Assume 15 mins saved per problem
      setSelectedImage(null);
    } catch (err: any) {
      console.error("Submission error:", err);
      setResponse(`Error: ${err.message || "Could not process request."}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full gap-2 px-1">
      {/* Output Section */}
      <div 
        ref={scrollRef}
        className="w-full flex-1 overflow-y-auto p-4 sm:p-6 glass rounded-[1.5rem] sm:rounded-[2rem] relative group"
      >
        {/* Subtle glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[100px] pointer-events-none group-hover:bg-indigo-500/10 transition-all duration-700" />
        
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
                className="w-2 h-5 bg-indigo-500 rounded-full inline-block ml-1 align-middle"
              />
            )}
          </motion.div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center space-y-6 text-zinc-500">
            <div className="w-16 h-16 rounded-2xl bg-zinc-800/30 flex items-center justify-center border border-white/5 animate-pulse">
              <BrainCircuit className="w-8 h-8 text-zinc-600" />
            </div>
            <div className="flex flex-col items-center space-y-2">
              <p className="font-mono text-sm tracking-[0.3em] uppercase opacity-40">Awaiting Query</p>
              <p className="text-base font-medium opacity-20">Vaibhav is ready to assist</p>
            </div>
          </div>
        )}
      </div>

      {/* Input Section */}
      <div className="w-full flex flex-col relative group shrink-0 mb-1">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-emerald-500/10 rounded-[1.5rem] blur-lg opacity-0 group-focus-within:opacity-100 transition duration-1000"></div>
        
        <div className="relative w-full glass bg-zinc-950/90 rounded-[1rem] p-1.5 sm:p-2 shadow-2xl border-white/5 transition-all focus-within:border-indigo-500/40 focus-within:ring-2 focus-within:ring-indigo-500/10">
          <div className="flex items-start gap-2 sm:gap-3">
            {selectedImage && (
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative inline-block shrink-0"
              >
                <img src={selectedImage.url} alt="Selected" className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg border border-indigo-500/40 object-cover shadow-lg" />
                <button
                  onClick={removeImage}
                  className="absolute -top-1 -right-1 p-1 bg-zinc-900 hover:bg-red-500/20 text-zinc-400 hover:text-red-400 rounded-full border border-white/10 transition-all shadow-xl backdrop-blur-md"
                >
                  <X className="w-1 h-1" />
                </button>
              </motion.div>
            )}
            <textarea
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (error) setError('');
              }}
              placeholder="Ask anything..."
              className="w-full bg-transparent text-zinc-100 placeholder-zinc-700 focus:outline-none resize-none font-sans text-xs sm:text-sm leading-relaxed min-h-[30px] max-h-[60px] py-1"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                  handleSubmit();
                }
              }}
            />
          </div>

          <div className="mt-1 pb-0.5 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageUpload}
                className="hidden"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => fileInputRef.current?.click()}
                className="p-1.5 text-zinc-500 hover:text-indigo-400 transition-colors rounded-lg hover:bg-white/5"
                title="Upload Image"
              >
                <ImagePlus className="w-4 h-4 sm:w-5 h-5" />
              </motion.button>
              
              {error ? (
                <p className="text-red-400/80 text-[10px] sm:text-[11px] font-semibold tracking-wide truncate max-w-[100px] sm:max-w-xs">
                  {error}
                </p>
              ) : (
                <div className="flex items-center space-x-1.5 opacity-35">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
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
                disabled={isLoading || (!input.trim() && !selectedImage)}
                className={`flex items-center space-x-1.5 sm:space-x-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[11px] tracking-widest transition-all ${
                  isLoading || (!input.trim() && !selectedImage)
                  ? 'bg-zinc-800/30 text-zinc-600'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'
                }`}
              >
                {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : (
                  <>
                    <Send className="w-3 h-3 sm:w-3.5 h-3.5" />
                    <span>SOLVE</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {pendingImage && (
        <CropModal
          image={pendingImage}
          onCropComplete={handleCropComplete}
          onCancel={handleCropCancel}
        />
      )}
    </div>
  );
}
