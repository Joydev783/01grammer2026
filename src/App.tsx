/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Brain, 
  Trophy, 
  User, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  Volume2, 
  Zap, 
  Star, 
  Flame, 
  Coins, 
  ArrowLeft,
  LayoutDashboard,
  Sparkles,
  RefreshCw,
  Award
} from 'lucide-react';
import { GRAMMAR_TOPICS } from './content';
import { UserProgress, GrammarTopic, Question, Level } from './types';
import { generateAIQuestions } from './services/geminiService';

// --- Constants & Initial State ---
const INITIAL_PROGRESS: UserProgress = {
  xp: 0,
  level: 'Beginner',
  streak: 0,
  coins: 100,
  badges: [],
  completedLessons: [],
  lastActive: new Date().toISOString(),
};

const LEVELS: Level[] = ['Beginner', 'Intermediate', 'Advanced', 'Pro'];

// --- Components ---

const ProgressBar = ({ progress }: { progress: number }) => (
  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
    <motion.div 
      className="bg-emerald-500 h-full"
      initial={{ width: 0 }}
      animate={{ width: `${progress}%` }}
      transition={{ duration: 0.5 }}
    />
  </div>
);

const Badge = ({ name, icon: Icon }: { name: string, icon: any }) => (
  <div className="flex flex-col items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/10">
    <div className="p-3 bg-emerald-500/20 rounded-full text-emerald-400">
      <Icon size={24} />
    </div>
    <span className="text-xs font-medium text-white/80">{name}</span>
  </div>
);

export default function App() {
  const [view, setView] = useState<'dashboard' | 'lesson' | 'quiz' | 'ai-practice' | 'profile'>('dashboard');
  const [selectedTopic, setSelectedTopic] = useState<GrammarTopic | null>(null);
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('grammar_progress');
    return saved ? JSON.parse(saved) : INITIAL_PROGRESS;
  });
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [isAILoading, setIsAILoading] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(false);

  // Save progress to local storage
  useEffect(() => {
    localStorage.setItem('grammar_progress', JSON.stringify(progress));
  }, [progress]);

  // Streak logic
  useEffect(() => {
    const today = new Date().toDateString();
    const lastActive = new Date(progress.lastActive).toDateString();
    
    if (today !== lastActive) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();

      if (lastActive === yesterdayStr) {
        setProgress(prev => ({ ...prev, streak: prev.streak + 1, lastActive: new Date().toISOString() }));
      } else {
        setProgress(prev => ({ ...prev, streak: 1, lastActive: new Date().toISOString() }));
      }
    }
  }, []);

  // --- Helper Functions ---
  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const handleLessonSelect = (topic: GrammarTopic) => {
    setSelectedTopic(topic);
    setView('lesson');
  };

  const startPractice = async (topic: string, isAI: boolean = false) => {
    setIsAILoading(true);
    if (isAI) {
      const aiQuestions = await generateAIQuestions(topic, progress.level);
      setCurrentQuestions(aiQuestions);
    } else {
      // For demo, we'll generate some static questions if not AI
      // In a real app, these would be pre-defined in content.ts
      const demoQuestions: Question[] = [
        {
          id: 'q1',
          type: 'mcq',
          text: `Choose the correct form for: "He ___ to school every day."`,
          options: ['go', 'goes', 'going', 'went'],
          answer: 'goes',
          explanation: 'In Present Simple, we use V1+s/es with he/she/it.',
          hindiExplanation: 'Present Simple में he/she/it के साथ V1+s/es का प्रयोग होता है।',
          difficulty: 'Beginner'
        },
        {
          id: 'q2',
          type: 'fill',
          text: `I ___ (play) football yesterday.`,
          answer: 'played',
          explanation: 'Past Simple uses V2 form of the verb.',
          hindiExplanation: 'Past Simple में क्रिया के V2 रूप का प्रयोग होता है।',
          difficulty: 'Beginner'
        }
      ];
      setCurrentQuestions(demoQuestions);
    }
    setQuizIndex(0);
    setScore(0);
    setQuizFinished(false);
    setView('quiz');
    setIsAILoading(false);
  };

  const handleAnswer = (userAnswer: string) => {
    if (showFeedback) return;

    const isCorrect = userAnswer.toLowerCase().trim() === currentQuestions[quizIndex].answer.toLowerCase().trim();
    setLastAnswerCorrect(isCorrect);
    setShowFeedback(true);

    if (isCorrect) {
      setScore(prev => prev + 1);
      const newXp = progress.xp + 10;
      const currentLevelIndex = LEVELS.indexOf(progress.level);
      const nextLevelIndex = Math.min(LEVELS.length - 1, Math.floor(newXp / 1000));
      
      setProgress(prev => ({ 
        ...prev, 
        xp: newXp, 
        coins: prev.coins + 2,
        level: LEVELS[nextLevelIndex] as Level
      }));
    }

    setTimeout(() => {
      setShowFeedback(false);
      if (quizIndex + 1 < currentQuestions.length) {
        setQuizIndex(prev => prev + 1);
      } else {
        setQuizFinished(true);
        if (selectedTopic && !progress.completedLessons.includes(selectedTopic.id)) {
          setProgress(prev => ({
            ...prev,
            completedLessons: [...prev.completedLessons, selectedTopic.id]
          }));
        }
      }
    }, 2000);
  };

  // --- Views ---

  const Dashboard = () => (
    <div className="p-6 space-y-8 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Hello, Learner!</h1>
          <p className="text-white/60 text-sm">Ready to master English today?</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-1 bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full border border-orange-500/30">
            <Flame size={16} />
            <span className="text-sm font-bold">{progress.streak}</span>
          </div>
          <div className="flex items-center gap-1 bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full border border-yellow-500/30">
            <Coins size={16} />
            <span className="text-sm font-bold">{progress.coins}</span>
          </div>
        </div>
      </div>

      {/* Progress Card */}
      <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-6 rounded-3xl shadow-xl shadow-emerald-900/20 relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-emerald-100/80 text-xs font-bold uppercase tracking-wider">Current Level</span>
              <h2 className="text-3xl font-black text-white">{progress.level}</h2>
            </div>
            <div className="text-right">
              <span className="text-white text-2xl font-bold">{progress.xp}</span>
              <span className="text-emerald-100/60 text-sm ml-1">XP</span>
            </div>
          </div>
          <ProgressBar progress={(progress.xp % 1000) / 10} />
          <p className="text-emerald-100/80 text-xs font-medium">
            {1000 - (progress.xp % 1000)} XP more to reach next level
          </p>
        </div>
        <div className="absolute -right-4 -bottom-4 opacity-20 transform rotate-12">
          <Trophy size={120} />
        </div>
      </div>

      {/* Daily Task */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-white">Daily Tasks</h3>
          <span className="text-emerald-400 text-xs font-bold uppercase">1/3 Done</span>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4">
          <div className="bg-blue-500/20 p-3 rounded-xl text-blue-400">
            <Sparkles size={24} />
          </div>
          <div className="flex-1">
            <h4 className="text-white font-bold text-sm">AI Grammar Challenge</h4>
            <p className="text-white/40 text-xs">Complete 10 AI-generated questions</p>
          </div>
          <button 
            onClick={() => setView('ai-practice')}
            className="bg-white text-black px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-400 transition-colors"
          >
            Start
          </button>
        </div>
      </div>

      {/* Topics */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">Learning Path</h3>
        <div className="grid gap-4">
          {GRAMMAR_TOPICS.map((topic) => (
            <motion.div
              key={topic.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleLessonSelect(topic)}
              className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 cursor-pointer hover:bg-white/10 transition-colors group"
            >
              <div className="bg-emerald-500/20 p-3 rounded-xl text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <BookOpen size={24} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-white font-bold text-sm">{topic.title}</h4>
                  {progress.completedLessons.includes(topic.id) && (
                    <CheckCircle2 size={14} className="text-emerald-500" />
                  )}
                </div>
                <p className="text-white/40 text-xs">{topic.hindiTitle}</p>
              </div>
              <ChevronRight size={20} className="text-white/20 group-hover:text-white transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const LessonDetail = () => {
    if (!selectedTopic) return null;
    return (
      <div className="p-6 space-y-8 pb-24">
        <button onClick={() => setView('dashboard')} className="text-white/60 flex items-center gap-2 hover:text-white transition-colors">
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>

        <div className="space-y-2">
          <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">{selectedTopic.category}</span>
          <h1 className="text-3xl font-black text-white">{selectedTopic.title}</h1>
          <h2 className="text-xl text-white/60 font-medium">{selectedTopic.hindiTitle}</h2>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-6">
          <div className="space-y-2">
            <h3 className="text-emerald-400 font-bold text-sm uppercase">Explanation</h3>
            <p className="text-white leading-relaxed">{selectedTopic.explanation}</p>
            <p className="text-white/60 italic text-sm">{selectedTopic.hindiExplanation}</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-emerald-400 font-bold text-sm uppercase">Rules</h3>
            <ul className="space-y-3">
              {selectedTopic.rules.map((rule, i) => (
                <li key={i} className="flex gap-3 text-white/80 text-sm bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-emerald-500 font-bold">{i + 1}.</span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-emerald-400 font-bold text-sm uppercase">Examples</h3>
            <div className="space-y-3">
              {selectedTopic.examples.map((ex, i) => (
                <div key={i} className="bg-white/5 p-4 rounded-2xl border border-white/5 flex justify-between items-center group">
                  <div>
                    <p className="text-white font-medium">{ex.english}</p>
                    <p className="text-white/40 text-xs">{ex.hindi}</p>
                  </div>
                  <button onClick={() => speak(ex.english)} className="p-2 text-white/20 hover:text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition-all">
                    <Volume2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={() => startPractice(selectedTopic.title)}
            className="flex-1 bg-white text-black font-black py-4 rounded-2xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-2"
          >
            <Zap size={20} />
            Practice Now
          </button>
          <button 
            onClick={() => startPractice(selectedTopic.title, true)}
            disabled={isAILoading}
            className="flex-1 bg-emerald-600 text-white font-black py-4 rounded-2xl hover:bg-emerald-500 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isAILoading ? <RefreshCw className="animate-spin" /> : <Sparkles size={20} />}
            AI Challenge
          </button>
        </div>
      </div>
    );
  };

  const QuizView = () => {
    if (currentQuestions.length === 0) return null;

    if (quizFinished) {
      return (
        <div className="p-6 flex flex-col items-center justify-center min-h-[80vh] text-center space-y-6">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-emerald-500/20"
          >
            <Trophy size={48} />
          </motion.div>
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-white">Quiz Completed!</h2>
            <p className="text-white/60">You scored {score} out of {currentQuestions.length}</p>
          </div>
          <div className="flex gap-4 w-full">
            <div className="flex-1 bg-white/5 p-4 rounded-2xl border border-white/10">
              <p className="text-emerald-400 font-bold text-xl">+{score * 10}</p>
              <p className="text-white/40 text-xs uppercase font-bold">XP Earned</p>
            </div>
            <div className="flex-1 bg-white/5 p-4 rounded-2xl border border-white/10">
              <p className="text-yellow-400 font-bold text-xl">+{score * 2}</p>
              <p className="text-white/40 text-xs uppercase font-bold">Coins</p>
            </div>
          </div>
          <button 
            onClick={() => setView('dashboard')}
            className="w-full bg-white text-black font-black py-4 rounded-2xl hover:bg-emerald-400 transition-all"
          >
            Back to Dashboard
          </button>
        </div>
      );
    }

    const q = currentQuestions[quizIndex];

    return (
      <div className="p-6 space-y-8">
        <div className="flex justify-between items-center">
          <button onClick={() => setView('dashboard')} className="text-white/40 hover:text-white">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1 mx-8">
            <ProgressBar progress={((quizIndex) / currentQuestions.length) * 100} />
          </div>
          <span className="text-white/40 font-bold text-sm">{quizIndex + 1}/{currentQuestions.length}</span>
        </div>

        <div className="space-y-6">
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Brain size={80} />
            </div>
            <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border border-emerald-500/30">
              {q.type} • {q.difficulty}
            </span>
            <h3 className="text-xl font-bold text-white mt-4 leading-relaxed">{q.text}</h3>
          </div>

          <div className="grid gap-3">
            {q.type === 'mcq' && q.options?.map((opt, i) => (
              <motion.button
                key={i}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(opt)}
                disabled={showFeedback}
                className={`w-full text-left bg-white/5 border p-5 rounded-2xl text-white font-medium transition-all flex justify-between items-center group
                  ${showFeedback && opt.toLowerCase() === q.answer.toLowerCase() ? 'border-emerald-500 bg-emerald-500/10' : 'border-white/10'}
                  ${showFeedback && !lastAnswerCorrect && opt.toLowerCase() !== q.answer.toLowerCase() ? 'opacity-50' : ''}
                `}
              >
                <span>{opt}</span>
                {showFeedback && opt.toLowerCase() === q.answer.toLowerCase() && <CheckCircle2 size={18} className="text-emerald-500" />}
              </motion.button>
            ))}

            {(q.type === 'fill' || q.type === 'correction' || q.type === 'translation') && (
              <div className="space-y-4">
                <input 
                  type="text" 
                  disabled={showFeedback}
                  placeholder="Type your answer here..."
                  className={`w-full bg-white/5 border p-5 rounded-2xl text-white focus:outline-none transition-all
                    ${showFeedback ? (lastAnswerCorrect ? 'border-emerald-500 bg-emerald-500/10' : 'border-red-500 bg-red-500/10') : 'border-white/10 focus:border-emerald-500'}
                  `}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleAnswer((e.target as HTMLInputElement).value);
                    }
                  }}
                />
                {showFeedback && !lastAnswerCorrect && (
                  <p className="text-red-400 text-sm font-bold">Answer: {q.answer}</p>
                )}
              </div>
            )}
          </div>

          <AnimatePresence>
            {showFeedback && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 rounded-2xl border ${lastAnswerCorrect ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-red-500/10 border-red-500/30'}`}
              >
                <div className="flex items-center gap-3 mb-2">
                  {lastAnswerCorrect ? <CheckCircle2 className="text-emerald-500" /> : <XCircle className="text-red-500" />}
                  <h4 className={`font-bold ${lastAnswerCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
                    {lastAnswerCorrect ? 'Correct!' : 'Incorrect'}
                  </h4>
                </div>
                <p className="text-white/80 text-sm leading-relaxed">{q.explanation}</p>
                <p className="text-white/40 text-xs italic mt-2">{q.hindiExplanation}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  };

  const AIPracticeView = () => {
    const [topicInput, setTopicInput] = useState('');
    const [selectedLevel, setSelectedLevel] = useState<Level>(progress.level);

    return (
      <div className="p-6 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-white flex items-center gap-3">
            <Sparkles className="text-emerald-400" />
            AI Practice
          </h1>
          <p className="text-white/60">Generate unlimited custom grammar challenges.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-6">
          <div className="space-y-3">
            <label className="text-emerald-400 font-bold text-xs uppercase">Topic</label>
            <input 
              type="text" 
              value={topicInput}
              onChange={(e) => setTopicInput(e.target.value)}
              placeholder="e.g. Prepositions, Modal Verbs, Passive Voice..."
              className="w-full bg-white/10 border border-white/10 p-4 rounded-2xl text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-3">
            <label className="text-emerald-400 font-bold text-xs uppercase">Difficulty</label>
            <div className="grid grid-cols-2 gap-2">
              {LEVELS.map(l => (
                <button 
                  key={l}
                  onClick={() => setSelectedLevel(l)}
                  className={`py-3 rounded-xl text-sm font-bold transition-all ${selectedLevel === l ? 'bg-emerald-500 text-white' : 'bg-white/5 text-white/40 border border-white/10'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => startPractice(topicInput || 'General Grammar', true)}
            disabled={isAILoading}
            className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl hover:bg-emerald-500 transition-all flex items-center justify-center gap-3 shadow-lg shadow-emerald-900/40"
          >
            {isAILoading ? <RefreshCw className="animate-spin" /> : <Zap size={24} />}
            Generate Challenge
          </button>
        </div>

        <div className="space-y-4">
          <h3 className="text-white font-bold">Suggested Topics</h3>
          <div className="flex flex-wrap gap-2">
            {['Tenses', 'Articles', 'Direct Speech', 'Conditionals', 'Gerunds'].map(t => (
              <button 
                key={t}
                onClick={() => setTopicInput(t)}
                className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs text-white/60 hover:text-white hover:bg-white/10 transition-all"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ProfileView = () => (
    <div className="p-6 space-y-8">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-full p-1 shadow-xl">
          <div className="w-full h-full bg-black rounded-full flex items-center justify-center overflow-hidden">
            <User size={48} className="text-white/20" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-black text-white">Grammar Master</h2>
          <p className="text-emerald-400 font-bold text-sm uppercase tracking-widest">{progress.level} Level</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-center">
          <p className="text-2xl font-black text-white">{progress.xp}</p>
          <p className="text-white/40 text-[10px] font-bold uppercase">Total XP</p>
        </div>
        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-center">
          <p className="text-2xl font-black text-white">{progress.completedLessons.length}</p>
          <p className="text-white/40 text-[10px] font-bold uppercase">Lessons Done</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">Achievements</h3>
        <div className="grid grid-cols-3 gap-4">
          <Badge name="Early Bird" icon={Zap} />
          <Badge name="Grammar Pro" icon={Award} />
          <Badge name="Streak King" icon={Flame} />
          <Badge name="Coin Collector" icon={Coins} />
          <Badge name="AI Explorer" icon={Sparkles} />
          <Badge name="Top Scorer" icon={Star} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-emerald-500/30">
      {/* Main Content */}
      <main className="max-w-md mx-auto min-h-screen relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {view === 'dashboard' && <Dashboard />}
            {view === 'lesson' && <LessonDetail />}
            {view === 'quiz' && <QuizView />}
            {view === 'ai-practice' && <AIPracticeView />}
            {view === 'profile' && <ProfileView />}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Navigation */}
        {view !== 'quiz' && (
          <nav className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/5 px-6 py-4 z-50">
            <div className="max-w-md mx-auto flex justify-between items-center">
              <NavButton 
                active={view === 'dashboard'} 
                onClick={() => setView('dashboard')} 
                icon={LayoutDashboard} 
                label="Home" 
              />
              <NavButton 
                active={view === 'ai-practice'} 
                onClick={() => setView('ai-practice')} 
                icon={Brain} 
                label="AI Practice" 
              />
              <NavButton 
                active={view === 'profile'} 
                onClick={() => setView('profile')} 
                icon={User} 
                label="Profile" 
              />
            </div>
          </nav>
        )}
      </main>
    </div>
  );
}

const NavButton = ({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-emerald-400' : 'text-white/40 hover:text-white/60'}`}
  >
    <div className={`p-2 rounded-xl transition-all ${active ? 'bg-emerald-500/10' : ''}`}>
      <Icon size={24} />
    </div>
    <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
  </button>
);
