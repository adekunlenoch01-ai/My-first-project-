/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Clock, 
  ChevronRight, 
  RotateCcw, 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  Timer,
  LayoutDashboard,
  BrainCircuit,
  GraduationCap
} from 'lucide-react';
import { QUESTIONS } from './questions';
import { Question, QuizResult } from './types';

// Components
const ProgressBar = ({ current, total }: { current: number, total: number }) => (
  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-8">
    <motion.div 
      className="bg-blue-600 h-full"
      initial={{ width: 0 }}
      animate={{ width: `${(current / total) * 100}%` }}
      transition={{ duration: 0.5 }}
    />
  </div>
);

export default function App() {
  const [gameState, setGameState] = useState<'start' | 'quiz' | 'result'>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [answers, setAnswers] = useState<QuizResult['answers']>([]);
  const [startTime, setStartTime] = useState(0);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval: number;
    if (gameState === 'quiz') {
      interval = window.setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  const startQuiz = () => {
    setGameState('quiz');
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setTimer(0);
    setStartTime(Date.now());
  };

  const handleAnswerSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;
    
    const currentQuestion = QUESTIONS[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
    setAnswers(prev => [...prev, {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect
    }]);
    
    setIsAnswered(true);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setGameState('result');
    }
  };

  const resetQuiz = () => {
    setGameState('start');
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const score = answers.filter(a => a.isCorrect).length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-50/50 rounded-full blur-3xl" />
        <div className="absolute top-[60%] -right-[10%] w-[50%] h-[50%] bg-indigo-50/50 rounded-full blur-3xl" />
      </div>

      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">HistologyPro</span>
          </div>
          {gameState === 'quiz' && (
            <div className="flex items-center gap-4 text-sm font-medium text-slate-600">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {formatTime(timer)}
              </div>
              <div className="h-4 w-px bg-slate-200" />
              <div>Q {currentQuestionIndex + 1}/{QUESTIONS.length}</div>
            </div>
          )}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {gameState === 'start' && (
            <motion.div 
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
                <GraduationCap className="w-3.5 h-3.5" />
                University Exam Prep
              </div>
              <h1 className="text-5xl font-black text-slate-900 mb-6 leading-tight">
                Master Animal Histology <br />
                <span className="text-blue-600">Practice Test</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto leading-relaxed">
                Test your knowledge on tissue types, cell structures, and biological functions based on the TAU-BMS 128 curriculum.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {[
                  { icon: BookOpen, label: '10 High-Yield Questions', sub: 'PDF Verified' },
                  { icon: Timer, label: 'Timed Environment', sub: 'CBT Simulation' },
                  { icon: LayoutDashboard, label: 'Detailed Results', sub: 'Instant Review' },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <item.icon className="w-8 h-8 text-blue-600 mb-3 mx-auto" />
                    <div className="font-bold text-slate-900">{item.label}</div>
                    <div className="text-xs text-slate-500 uppercase tracking-wide mt-1">{item.sub}</div>
                  </div>
                ))}
              </div>

              <button 
                id="start-quiz-btn"
                onClick={startQuiz}
                className="group relative px-10 py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-blue-600 transition-all duration-300 transform hover:-translate-y-1"
              >
                Launch Practice Exam
                <ChevronRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}

          {gameState === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-2xl mx-auto"
            >
              <ProgressBar current={currentQuestionIndex + 1} total={QUESTIONS.length} />
              
              <div className="mb-8">
                <span className="inline-block px-3 py-1 rounded bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
                  {currentQuestion.category} Tissue
                </span>
                <h2 className="text-2xl font-bold text-slate-900 leading-snug">
                  {currentQuestion.question}
                </h2>
              </div>

              <div className="space-y-3 mb-8">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedAnswer === idx;
                  const showResult = isAnswered;
                  const isCorrect = idx === currentQuestion.correctAnswer;
                  
                  let borderColor = 'border-slate-200';
                  let bgColor = 'bg-white';
                  let icon = null;

                  if (showResult) {
                    if (isCorrect) {
                      borderColor = 'border-green-500';
                      bgColor = 'bg-green-50';
                      icon = <CheckCircle2 className="w-5 h-5 text-green-600" />;
                    } else if (isSelected) {
                      borderColor = 'border-red-500';
                      bgColor = 'bg-red-50';
                      icon = <XCircle className="w-5 h-5 text-red-600" />;
                    }
                  } else if (isSelected) {
                    borderColor = 'border-blue-600';
                    bgColor = 'bg-blue-50';
                  }

                  return (
                    <button
                      key={idx}
                      id={`option-${idx}`}
                      disabled={isAnswered}
                      onClick={() => handleAnswerSelect(idx)}
                      className={`w-full p-5 rounded-xl border-2 text-left flex items-center justify-between transition-all group ${borderColor} ${bgColor} ${!isAnswered && 'hover:border-blue-300 hover:bg-slate-50 active:scale-[0.99]'}`}
                    >
                      <span className={`font-medium ${isSelected ? 'text-blue-700' : 'text-slate-700'} ${showResult && isCorrect ? 'text-green-700' : ''}`}>
                        {option}
                      </span>
                      {icon}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {isAnswered && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 bg-blue-50 border border-blue-100 rounded-xl mb-8"
                  >
                    <p className="text-sm text-blue-900 leading-relaxed">
                      <span className="font-bold">Explanation:</span> {currentQuestion.explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-end">
                {!isAnswered ? (
                  <button
                    id="submit-answer-btn"
                    disabled={selectedAnswer === null}
                    onClick={submitAnswer}
                    className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
                  >
                    Confirm Answer
                  </button>
                ) : (
                  <button
                    id="next-question-btn"
                    onClick={nextQuestion}
                    className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center gap-2"
                  >
                    {currentQuestionIndex < QUESTIONS.length - 1 ? 'Next Question' : 'Finish Quiz'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {gameState === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-xl mx-auto text-center"
            >
              <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-blue-600" />
                <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
                <h2 className="text-3xl font-black text-slate-900 mb-2">Exam Competed!</h2>
                <div className="text-slate-500 uppercase tracking-widest font-bold text-sm mb-6">Your Final Grade</div>
                
                <div className="flex justify-center items-end gap-2 mb-8">
                  <span className="text-7xl font-black text-blue-600">{(score / QUESTIONS.length) * 100}</span>
                  <span className="text-2xl font-bold text-slate-400 mb-2">%</span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="text-slate-500 text-xs font-bold uppercase mb-1">Score</div>
                    <div className="text-xl font-bold text-slate-900">{score} / {QUESTIONS.length}</div>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="text-slate-500 text-xs font-bold uppercase mb-1">Time Took</div>
                    <div className="text-xl font-bold text-slate-900">{formatTime(timer)}</div>
                  </div>
                </div>

                <button 
                  id="restart-quiz-btn"
                  onClick={resetQuiz}
                  className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Restart Practice Test
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-8 text-center text-slate-400 text-sm">
        <p>© 2026 HistologyPro Lab. All rights reserved.</p>
        <p className="mt-1">Generated from TAU-BMS 128 Study Resources</p>
      </footer>
    </div>
  );
}
