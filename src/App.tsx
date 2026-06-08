import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { rawQuestions } from './data';
import { shuffleArray } from './utils';
import { QuestionCard } from './components/QuestionCard';
import { playSuccessSound, playErrorSound } from './audio';
import { Activity, Clock, Moon, Sun, Search, List, ChevronRight, ChevronLeft, RotateCcw } from 'lucide-react';
import { Question, QuizState } from './types';

// Extract a clean subset of up to 100 questions for optimal browser memory
const MAX_QUESTIONS = 100;

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [view, setView] = useState<'start' | 'quiz' | 'results' | 'review'>('start');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submittedCurrent, setSubmittedCurrent] = useState(false);
  
  // Settings
  const [useTimer, setUseTimer] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(3600); // 1 hour default
  const [timerInterval, setTimerInterval] = useState<number | null>(null);

  // Review mode states
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all'|'correct'|'incorrect'|'unanswered'>('all');
  const [navSearch, setNavSearch] = useState('');
  const [navFilter, setNavFilter] = useState<'all'|'answered'|'unanswered'|'correct'|'incorrect'>('all');

  // Toggle dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Init Quiz
  const startQuiz = () => {
    // 1. Shuffle questions
    let shuffledQ = shuffleArray([...rawQuestions]).slice(0, MAX_QUESTIONS);
    // 2. Shuffle options inside each question
    shuffledQ = shuffledQ.map(q => ({ ...q, options: shuffleArray([...q.options]) }));
    
    setQuestions(shuffledQ);
    setCurrentIdx(0);
    setAnswers({});
    setSubmittedCurrent(false);
    setView('quiz');
    
    if (useTimer) {
      setTimeRemaining(shuffledQ.length * 60); // 1 min per question
    }
  };

  // Timer logic
  useEffect(() => {
    if (view === 'quiz' && useTimer) {
      const id = window.setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            clearInterval(id);
            endQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      setTimerInterval(id);
      return () => clearInterval(id);
    } else if (timerInterval) {
      clearInterval(timerInterval);
    }
  }, [view, useTimer]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (option: string) => {
    if (submittedCurrent) return;
    
    const currentQ = questions[currentIdx];
    const isCorrect = option === currentQ.correctAnswer;
    
    if (isCorrect) playSuccessSound();
    else playErrorSound();

    setAnswers(prev => ({ ...prev, [currentQ.id]: option }));
    setSubmittedCurrent(true);
  };

  const nextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSubmittedCurrent(answers[questions[currentIdx + 1].id] !== undefined);
    } else {
      endQuiz();
    }
  };

  const prevQuestion = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
      setSubmittedCurrent(answers[questions[currentIdx - 1].id] !== undefined);
    }
  };

  const endQuiz = () => {
    setView('results');
  };

  // Derived metrics
  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.values(answers).reduce((acc, ans, i) => {
    const qId = Object.keys(answers)[i];
    const q = questions.find(q => q.id === qId);
    return acc + (q && q.correctAnswer === ans ? 1 : 0);
  }, 0);
  const wrongCount = answeredCount - correctCount;
  const unansweredCount = questions.length - answeredCount;
  const percentage = Math.round((correctCount / questions.length) * 100) || 0;

  // Render Start Screen
  if (view === 'start') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-app-bg transition-colors duration-300">
        <div className="absolute top-4 right-4">
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-3 rounded-full glass-panel hover:bg-app-hover transition text-app-text-sec">
            {isDarkMode ? <Sun size={24} className="text-app-warning" /> : <Moon size={24} />}
          </button>
        </div>
        
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-panel p-10 max-w-xl w-full rounded-3xl text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-app-bg-sec p-4 rounded-2xl border border-app-border">
              <Activity size={48} className="text-app-primary" />
            </div>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-app-text">
            Pathology Exam Prep
          </h1>
          <p className="text-app-text-sec mb-8 px-4 leading-relaxed">
            Master veterinary pathology with our adaptive examination bank. Features randomized questions, real-time analytics, and comprehensive review mode.
          </p>
          
          <div className="bg-app-bg-sec rounded-2xl p-6 mb-8 flex items-center justify-between border border-app-border">
            <div className="flex items-center gap-3">
              <Clock className="text-app-secondary" />
              <span className="font-medium text-app-text">Exam Timer</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={useTimer} onChange={() => setUseTimer(!useTimer)} />
              <div className="w-11 h-6 bg-app-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-app-primary"></div>
            </label>
          </div>

          <button 
            onClick={startQuiz}
            className="w-full py-4 bg-app-primary hover:bg-app-primary-hover text-white rounded-xl font-semibold text-lg transition-all shadow-glow-primary flex justify-center items-center gap-2"
          >
            Start Assessment <ChevronRight size={20} />
          </button>
        </motion.div>
        <footer className="absolute bottom-4 text-app-text-muted text-sm font-medium">𝕶𝖆𝖗𝖊𝖊𝖒</footer>
      </div>
    );
  }

  // Render Results
  if (view === 'results') {
    return (
      <div className="min-h-screen py-12 px-6 flex flex-col items-center bg-app-bg transition-colors duration-300">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-panel p-10 max-w-2xl w-full rounded-3xl text-center">
          <h2 className="text-3xl font-bold mb-2 text-app-text">Detailed Analysis</h2>
          <div className="text-7xl font-light mb-8 text-app-primary">{percentage}%</div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <div className="p-4 rounded-2xl bg-app-bg-sec border border-app-border">
              <div className="text-app-text-sec text-sm mb-1">Total</div>
              <div className="text-2xl font-semibold text-app-text">{questions.length}</div>
            </div>
            <div className="p-4 rounded-2xl bg-app-correct-bg border border-app-correct-border">
              <div className="text-app-success text-sm mb-1">Correct</div>
              <div className="text-2xl font-semibold text-app-success">{correctCount}</div>
            </div>
            <div className="p-4 rounded-2xl bg-app-wrong-bg border border-app-wrong-border">
              <div className="text-app-error text-sm mb-1">Incorrect</div>
              <div className="text-2xl font-semibold text-app-error">{wrongCount}</div>
            </div>
            <div className="p-4 rounded-2xl bg-app-bg-sec border border-app-border">
              <div className="text-app-text-sec text-sm mb-1">Skipped</div>
              <div className="text-2xl font-semibold text-app-text">{unansweredCount}</div>
            </div>
          </div>
          
          <p className="text-app-text-sec mb-8 px-4">
            {percentage >= 80 ? "Outstanding performance! You are well prepared." : 
             percentage >= 60 ? "Good effort, but there are areas to review further." : 
             "We recommend a comprehensive review of the material before retaking."}
          </p>

          <div className="flex gap-4 justify-center">
            <button onClick={() => setView('review')} className="px-6 py-3 bg-app-bg-sec text-app-text border border-app-border rounded-xl font-medium hover:bg-app-hover transition flex items-center gap-2">
              <List size={20} /> Review Questions
            </button>
            <button onClick={startQuiz} className="px-6 py-3 bg-app-primary text-white rounded-xl font-medium hover:bg-app-primary-hover shadow-glow-primary transition flex items-center gap-2">
              <RotateCcw size={20} /> Retake Exam
            </button>
          </div>
        </motion.div>
        <footer className="mt-auto pt-8 text-app-text-muted text-sm font-medium">𝕶𝖆𝖗𝖊𝖊𝖒</footer>
      </div>
    );
  }

  // Render Review Mode
  if (view === 'review') {
    const filteredQuestions = questions.filter(q => {
      const isMatch = q.text.toLowerCase().includes(searchQuery.toLowerCase());
      const state = answers[q.id];
      const isCorrect = state === q.correctAnswer;
      
      if (!isMatch) return false;
      if (filterType === 'all') return true;
      if (filterType === 'correct') return isCorrect;
      if (filterType === 'incorrect') return state && !isCorrect;
      if (filterType === 'unanswered') return !state;
      return true;
    });

    return (
      <div className="min-h-screen flex flex-col py-8 px-4 max-w-4xl mx-auto w-full bg-app-bg transition-colors duration-300">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-app-text">Review Mode</h1>
          <button onClick={() => setView('results')} className="px-4 py-2 bg-app-bg-sec border border-app-border hover:bg-app-hover text-app-text rounded-lg transition text-sm font-medium">Back to Results</button>
        </div>

        <div className="glass-panel p-4 rounded-xl mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-app-text-muted" size={20} />
            <input 
              type="text" 
              placeholder="Search concepts or keywords..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-app-bg-sec border border-app-border text-app-text rounded-lg focus:outline-none focus:ring-2 focus:ring-app-primary"
            />
          </div>
          <select 
            value={filterType} 
            onChange={e => setFilterType(e.target.value as any)}
            className="px-4 py-2 bg-app-bg-sec border border-app-border text-app-text rounded-lg outline-none focus:ring-2 focus:ring-app-primary"
          >
            <option value="all">All Questions</option>
            <option value="correct">Correctly Answered</option>
            <option value="incorrect">Incorrectly Answered</option>
            <option value="unanswered">Unanswered</option>
          </select>
        </div>

        <div className="space-y-6">
          {filteredQuestions.map((q, idx) => {
             const selected = answers[q.id];
             const isCorrect = selected === q.correctAnswer;
             return (
               <div key={q.id} className="glass-panel p-6 rounded-xl">
                 <div className="flex gap-4">
                   <div className="font-mono text-sm text-app-text-muted">Q{questions.findIndex(x => x.id === q.id) + 1}</div>
                   <div className="flex-1">
                     <h3 className="font-medium text-lg text-app-text leading-relaxed mb-4">{q.text}</h3>
                     <div className="grid md:grid-cols-2 gap-3">
                       {q.options.map(opt => {
                         const isOptSelected = selected === opt;
                         const isOptCorrect = q.correctAnswer === opt;
                         let bgClass = "bg-app-bg-sec border-app-border text-app-text-sec";
                         if (isOptCorrect) bgClass = "bg-app-correct-bg border-app-correct-border text-app-success ring-2 ring-app-correct-border/50";
                         else if (isOptSelected && !isOptCorrect) bgClass = "bg-app-wrong-bg border-app-wrong-border text-app-error";

                         return (
                           <div key={opt} className={`p-3 rounded-lg border content-center ${bgClass} text-sm`}>
                             {opt}
                             {isOptCorrect && <span className="ml-2 text-xs uppercase tracking-wider font-semibold opacity-80">(Correct Answer)</span>}
                             {isOptSelected && !isOptCorrect && <span className="ml-2 text-xs uppercase font-semibold opacity-80">(Your Answer)</span>}
                           </div>
                         );
                       })}
                     </div>
                     {q.explanation && (
                        <div className="mt-4 p-3 bg-app-bg-sec text-app-text-sec border border-app-divider rounded-lg text-sm">
                          <span className="font-semibold text-xs uppercase tracking-wider mb-1 block">Explanation</span>
                          {q.explanation}
                        </div>
                     )}
                   </div>
                 </div>
               </div>
             )
          })}
          {filteredQuestions.length === 0 && (
            <div className="text-center py-12 text-app-text-muted">No questions found matching your criteria.</div>
          )}
        </div>
        <footer className="mt-auto pt-12 pb-4 text-center text-app-text-muted text-sm font-medium">𝕶𝖆𝖗𝖊𝖊𝖒</footer>
      </div>
    );
  }

  // Render Active Quiz
  const progressPercent = ((currentIdx + 1) / questions.length) * 100;
  
  return (
    <div className="min-h-screen py-6 px-4 md:px-8 flex flex-col bg-app-bg transition-colors duration-300">
      {/* Quiz Header */}
      <header className="max-w-5xl w-full mx-auto mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex-1 w-full">
          <div className="flex items-center justify-between mb-2 text-sm font-medium text-app-text-sec">
             <span>Question {currentIdx + 1} of {questions.length}</span>
             <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full bg-app-bg-sec border border-app-border rounded-full h-2 overflow-hidden flex">
            <motion.div 
               className="h-full bg-app-progress" 
               initial={{ width: 0 }} 
               animate={{ width: `${progressPercent}%` }}
               transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <div className="flex gap-4 items-center self-end md:self-center">
          {useTimer && (
            <div className={`glass-panel px-4 py-2 rounded-full font-mono text-sm flex items-center gap-2 text-app-text ${timeRemaining < 300 ? 'text-app-error' : ''}`}>
              <Clock size={16} /> {formatTime(timeRemaining)}
            </div>
          )}
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full glass-panel text-app-text-sec hover:bg-app-hover transition">
            {isDarkMode ? <Sun size={20} className="text-app-warning" /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 max-w-6xl w-full mx-auto grid md:grid-cols-[1fr_320px] gap-8">
        
        {/* Question Panel */}
        <div className="flex flex-col">
          <AnimatePresence mode="wait">
             <QuestionCard 
                key={questions[currentIdx].id}
                question={questions[currentIdx]}
                selectedAnswer={answers[questions[currentIdx].id]}
                onAnswerSelected={handleAnswerSelect}
                showResult={submittedCurrent}
             />
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex justify-between mt-8 max-w-3xl w-full mx-auto">
             <button 
                onClick={prevQuestion}
                disabled={currentIdx === 0}
                className="px-6 py-3 rounded-xl glass-panel flex items-center gap-2 font-medium disabled:opacity-50 hover:bg-app-hover text-app-text transition"
             >
                <ChevronLeft size={20} /> <span className="hidden sm:inline">Previous</span>
             </button>

             <button 
                onClick={nextQuestion}
                className="px-8 py-3 rounded-xl bg-app-primary text-white flex items-center gap-2 font-semibold hover:bg-app-primary-hover transition shadow-glow-primary"
             >
                {currentIdx === questions.length - 1 ? 'Finish Exam' : <><span className="hidden sm:inline">Next Question</span> <ChevronRight size={20} /></>}
             </button>
          </div>
        </div>

        {/* Right Sidebar - Navigator */}
        <div className="hidden md:flex flex-col w-full shrink-0 gap-4 self-start sticky top-6 h-[calc(100vh-8rem)] min-h-[500px] mb-8">
          
          {/* Stats Card */}
          <div className="glass-panel rounded-2xl p-5 shrink-0">
            <h3 className="text-xs font-bold uppercase tracking-wider text-app-text-muted mb-4">Statistics</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-app-bg-sec rounded-xl p-3 text-center border border-app-border">
                <div className="text-2xl font-bold text-app-success">{correctCount}</div>
                <div className="text-[10px] text-app-text-sec font-medium uppercase mt-1">Correct</div>
              </div>
              <div className="bg-app-bg-sec rounded-xl p-3 text-center border border-app-border">
                <div className="text-2xl font-bold text-app-error">{wrongCount}</div>
                <div className="text-[10px] text-app-text-sec font-medium uppercase mt-1">Incorrect</div>
              </div>
              <div className="bg-app-bg-sec rounded-xl p-3 text-center border border-app-border">
                <div className="text-2xl font-bold text-app-secondary">{unansweredCount}</div>
                <div className="text-[10px] text-app-text-sec font-medium uppercase mt-1">Remaining</div>
              </div>
              <div className="bg-app-bg-sec rounded-xl p-3 text-center border border-app-border">
                <div className="text-2xl font-bold text-app-warning">{correctCount * 10}</div>
                <div className="text-[10px] text-app-text-sec font-medium uppercase mt-1">Points</div>
              </div>
            </div>
          </div>

          {/* Navigation Card */}
          <div className="glass-panel rounded-2xl p-5 flex flex-col flex-1 min-h-0 overflow-hidden">
            <h3 className="text-xs font-bold uppercase tracking-wider text-app-text-muted mb-4 shrink-0">Navigator</h3>
            
            {/* Search */}
            <div className="relative mb-3 shrink-0">
              <Search className="absolute left-3 top-2.5 text-app-text-muted" size={16} />
              <input
                 type="text"
                 placeholder="Search questions..."
                 value={navSearch}
                 onChange={(e) => setNavSearch(e.target.value)}
                 className="w-full pl-9 pr-3 py-2 text-sm bg-app-bg border border-app-border rounded-lg focus:outline-none focus:ring-2 focus:ring-app-primary text-app-text"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-1.5 mb-4 shrink-0">
              {(['all', 'answered', 'unanswered', 'correct', 'incorrect'] as const).map(filter => (
                <button
                  key={filter}
                  onClick={() => setNavFilter(filter)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-full border transition-colors capitalize ${
                    navFilter === filter 
                      ? 'bg-app-primary border-app-primary text-white' 
                      : 'bg-app-bg-sec border-app-border text-app-text-sec hover:border-app-primary hover:text-app-primary'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-6 gap-[5px] overflow-y-auto pr-1 flex-1 min-h-0 sidebar-scrollbar content-start pb-2">
              {questions.map((q, i) => {
                 const answered = answers[q.id];
                 const isMatch = q.text.toLowerCase().includes(navSearch.toLowerCase());
                 if (!isMatch) return null;
                 
                 if (navFilter === 'answered' && !answered) return null;
                 if (navFilter === 'unanswered' && answered) return null;
                 if (navFilter === 'correct' && answered !== q.correctAnswer) return null;
                 if (navFilter === 'incorrect' && (!answered || answered === q.correctAnswer)) return null;

                 const isActive = i === currentIdx;
                 const baseClass = "aspect-square rounded-[7px] border-[1.5px] text-[11px] font-semibold flex items-center justify-center transition-colors font-sans";
                 
                 let btnClass = baseClass + " bg-app-bg-sec border-app-border text-app-text-sec hover:border-app-primary hover:text-app-primary";
                 
                 if (isActive) {
                    btnClass = baseClass + " bg-app-primary border-app-primary text-white shadow-glow-primary transform scale-[1.12] z-10";
                 } else if (answered) {
                   const isCorrect = answered === q.correctAnswer;
                   if (isCorrect) {
                      btnClass = baseClass + " bg-app-correct-bg border-app-correct-border text-app-success";
                   } else {
                      btnClass = baseClass + " bg-app-wrong-bg border-app-wrong-border text-app-error";
                   }
                 }

                 return (
                   <button 
                     key={q.id}
                     onClick={() => {
                       setCurrentIdx(i);
                       setSubmittedCurrent(answers[questions[i].id] !== undefined);
                     }}
                     className={btnClass}
                   >
                     {i + 1}
                   </button>
                 )
              })}
            </div>
          </div>

          <button 
             onClick={endQuiz}
             className="w-full mt-2 py-3 bg-app-wrong-bg hover:opacity-80 border border-app-wrong-border text-app-error rounded-xl font-bold flex items-center justify-center transition-all text-sm shadow-sm shrink-0"
          >
             End Exam Early
          </button>
        </div>

      </div>
      <footer className="mt-auto pt-8 pb-4 text-center text-app-text-muted text-sm font-medium">𝕶𝖆𝖗𝖊𝖊𝖒</footer>
    </div>
  );
}
