/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Vidwan } from './components/Vidwan';
import { Sarthii } from './components/Sarthii';
import { EfficiencyTracker } from './components/EfficiencyTracker';
import { HistoryPanel } from './components/HistoryPanel';
import { HomeScreen } from './components/HomeScreen';
import { Terminal, BrainCircuit, History } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HistoryItem, ExamType } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'vidwan' | 'sarthii'>('vidwan');
  const [minutesSaved, setMinutesSaved] = useState(0);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [loadedItem, setLoadedItem] = useState<HistoryItem | null>(null);
  const [selectedExam, setSelectedExam] = useState<ExamType | null>(null);

  const handleTimeSaved = (mins: number) => {
    setMinutesSaved((prev) => prev + mins);
  };

  const handleSaveHistory = (type: 'vidwan' | 'sarthii', query: string, response: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      type,
      query,
      response,
      timestamp: Date.now(),
    };
    setHistory((prev) => [newItem, ...prev]);
  };

  const handleSelectHistory = (item: HistoryItem) => {
    setActiveTab(item.type);
    setLoadedItem(item);
    setIsHistoryOpen(false);
  };

  return (
    <AnimatePresence mode="wait">
      {!selectedExam ? (
        <motion.div 
          key="home-screen" 
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <HomeScreen onSelect={setSelectedExam} />
        </motion.div>
      ) : (
        <motion.div 
          key="app-content"
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="h-screen bg-transparent text-zinc-100 flex flex-col font-sans selection:bg-indigo-500/30 overflow-hidden"
        >
          {/* Decorative background glow */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Header */}
      <header className="flex flex-col sm:flex-row items-center justify-between px-4 sm:px-10 py-1.5 sm:py-2.5 border-b border-white/5 bg-zinc-950/40 backdrop-blur-2xl z-10 shrink-0 gap-2 sm:gap-0">
        <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex items-center space-x-3 sm:space-x-4 px-1 sm:px-2">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, x: -20 }}
              animate={{ scale: 1, opacity: 1, x: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-[0.7rem] sm:rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.3)] border border-white/10"
            >
              <Terminal className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="font-bold text-lg sm:text-xl tracking-tight leading-none text-white h-[22.9965px]">
                VAIBHAV
              </h1>
              <span className="text-[8px] sm:text-[9px] font-mono text-zinc-500 uppercase tracking-[0.2em] font-semibold mt-0.5 block">Elite AI Engine v1.0</span>
            </motion.div>
          </div>
          
          <button
            onClick={() => setIsHistoryOpen(true)}
            className="sm:hidden p-1.5 bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-zinc-100 rounded-lg transition-all border border-white/5"
            title="View History"
          >
            <History className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex items-center space-x-3 sm:space-x-4 w-full sm:w-auto justify-between sm:justify-end px-1 sm:px-2">
          <div className="relative flex-1 sm:flex-none">
            <select
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value as ExamType)}
              className="w-full sm:w-auto appearance-none bg-white/5 border border-white/10 hover:border-indigo-500/30 text-zinc-200 text-[11px] sm:text-xs font-medium rounded-lg px-3 py-1.5 pr-8 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer outline-none shadow-lg"
            >
              <option value="JEE" className="bg-zinc-900">JEE</option>
              <option value="NEET" className="bg-zinc-900">NEET</option>
              <option value="NDA" className="bg-zinc-900">NDA</option>
              <option value="CA" className="bg-zinc-900">CA</option>
              <option value="UPSC" className="bg-zinc-900">UPSC</option>
              <option value="Other" className="bg-zinc-900">Other</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
          <EfficiencyTracker minutesSaved={minutesSaved} />
          <button
            onClick={() => setIsHistoryOpen(true)}
            className="hidden sm:flex p-2.5 bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-zinc-100 rounded-xl transition-all border border-white/5 group"
            title="View History"
          >
            <History className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col max-w-5xl w-full mx-auto px-4 sm:px-6 py-2 sm:py-3 lg:py-4 min-h-0">
        
        {/* Navigation */}
        <motion.div 
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-row items-center justify-between gap-2 sm:gap-3 mb-2 sm:mb-2.5 shrink-0"
        >
          <div className="flex space-x-1 p-1 rounded-lg sm:rounded-xl border border-white/5 bg-zinc-900/50 backdrop-blur-md w-full sm:w-fit shadow-2xl">
            <button
              onClick={() => setActiveTab('vidwan')}
              className={`flex-1 sm:flex-none flex items-center justify-center space-x-2 px-3 sm:px-8 py-1.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-bold tracking-[0.1em] transition-all duration-300 ${
                activeTab === 'vidwan' 
                  ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)] border border-white/10' 
                  : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
              }`}
            >
              <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>VIDWAN</span>
            </button>
            <button
              onClick={() => setActiveTab('sarthii')}
              className={`flex-1 sm:flex-none flex items-center justify-center space-x-2 px-3 sm:px-8 py-1.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-bold tracking-[0.1em] transition-all duration-300 ${
                activeTab === 'sarthii' 
                  ? 'bg-emerald-600 text-white shadow-[0_0_20px_rgba(5,150,105,0.4)] border border-white/10' 
                  : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
              }`}
            >
              <BrainCircuit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>SARTHII</span>
            </button>
          </div>
        </motion.div>

        {/* Tab Content */}
        <div className="flex-1 relative min-h-0">
          <AnimatePresence mode="wait">
            {activeTab === 'vidwan' ? (
              <motion.div
                key="vidwan"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0"
              >
                <Vidwan 
                  onTimeSaved={handleTimeSaved} 
                  onSaveHistory={(q, r) => handleSaveHistory('vidwan', q, r)}
                  loadedItem={loadedItem}
                  selectedExam={selectedExam}
                />
              </motion.div>
            ) : (
              <motion.div
                key="sarthii"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0"
              >
                <Sarthii 
                  onTimeSaved={handleTimeSaved}
                  onSaveHistory={(q, r) => handleSaveHistory('sarthii', q, r)}
                  loadedItem={loadedItem}
                  selectedExam={selectedExam}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <HistoryPanel
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelect={handleSelectHistory}
      />
    </motion.div>
      )}
    </AnimatePresence>
  );
}
