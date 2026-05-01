import { motion } from 'motion/react';
import { ExamType } from '../types';
import { Terminal, BookOpen, Target, Briefcase, Landmark, Globe } from 'lucide-react';

interface HomeScreenProps {
  onSelect: (exam: ExamType) => void;
}

const EXAMS: { id: ExamType; label: string; icon: any; description: string }[] = [
  { id: 'JEE', label: 'JEE', icon: Target, description: 'Engineering Entrance' },
  { id: 'NEET', label: 'NEET', icon: BookOpen, description: 'Medical Entrance' },
  { id: 'NDA', label: 'NDA', icon: Globe, description: 'Defense Academy' },
  { id: 'CA', label: 'CA', icon: Briefcase, description: 'Chartered Accountancy' },
  { id: 'UPSC', label: 'UPSC', icon: Landmark, description: 'Civil Services' },
  { id: 'Other', label: 'Other', icon: Terminal, description: 'General Studies & Others' },
];

export function HomeScreen({ onSelect }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6 sm:p-8 selection:bg-indigo-500/30 relative font-sans overflow-x-hidden">
      {/* Cinematic background elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="fixed top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-indigo-600/10 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none -z-0" 
      />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="fixed bottom-0 left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-emerald-600/5 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none -z-0" 
      />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl w-full py-12 sm:py-20 space-y-12 sm:space-y-16 relative z-10"
      >
        <div className="text-center space-y-6 sm:space-y-8">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0, rotate: -45 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ 
              type: "spring", 
              damping: 20, 
              stiffness: 80, 
              delay: 0.3,
            }}
            className="relative w-28 h-28 sm:w-36 sm:h-36 mx-auto mb-10 sm:mb-14 group"
          >
            {/* Animated Glow Rings with slower, more subtle movement */}
            <motion.div 
              animate={{ 
                scale: [1, 1.15, 1],
                opacity: [0.15, 0.4, 0.15]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-6 bg-indigo-500/20 rounded-full blur-3xl p-1"
            />
            <motion.div 
              animate={{ 
                scale: [1.15, 1, 1.15],
                opacity: [0.1, 0.25, 0.1]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -inset-10 bg-emerald-500/10 rounded-full blur-[40px] sm:blur-[60px]"
            />
            
            <div className="relative w-full h-full bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-800 rounded-[2.5rem] sm:rounded-[3rem] flex items-center justify-center shadow-[0_0_80px_rgba(79,70,229,0.5)] border border-white/20 transform-gpu transition-all duration-700 group-hover:scale-105 group-hover:rotate-3">
              <Terminal className="w-14 h-14 sm:w-20 sm:h-20 text-white drop-shadow-2xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-[inherit]" />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="space-y-4 px-4"
          >
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter text-white drop-shadow-sm">
              VAIBHAV
            </h1>
            <p className="text-zinc-400 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed mt-4">
              Intelligence Redefined.<br className="hidden sm:block" /> 
              Initialising Local Engine.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-12 px-4 sm:px-0">
          {EXAMS.map((exam, i) => {
            const Icon = exam.icon;
            return (
              <motion.button
                key={exam.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.05, duration: 0.4 }}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(exam.id)}
                className="group relative flex flex-col items-center justify-center p-6 sm:p-8 glass rounded-[1.5rem] sm:rounded-[2rem] transition-all duration-300 overflow-hidden border-white/5 hover:border-indigo-500/30 shadow-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-zinc-800/30 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-indigo-600/10 transition-colors border border-white/5">
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-zinc-400 group-hover:text-indigo-400 transition-colors" />
                </div>
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 group-hover:text-white mb-2 sm:mb-3">{exam.label}</h3>
                <p className="text-xs sm:text-sm text-zinc-400 group-hover:text-zinc-300 text-center font-medium opacity-80 uppercase tracking-widest leading-relaxed px-4">{exam.description}</p>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
