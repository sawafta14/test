import React, { useState, useEffect } from 'react';
import { Gamepad2, BrainCircuit } from 'lucide-react';
import Hero from './components/Hero';
import GreetingSection from './components/GreetingSection';
import QuizModal from './components/QuizModal';
import Leaderboard from './components/Leaderboard';
import GameModal from './components/GameModal';
import { Greeting, QuizResult } from './types';

// Initial dummy data
const INITIAL_GREETINGS: Greeting[] = [
  {
    id: '1',
    name: 'صديق قديم',
    message: 'كل عام وانت بخير يا اسطورة، عقبال المية سنة!',
    cardStyle: 'gradient',
    timestamp: Date.now() - 100000
  }
];

const App: React.FC = () => {
  const [greetings, setGreetings] = useState<Greeting[]>(() => {
    const saved = localStorage.getItem('iyad_birthday_greetings');
    return saved ? JSON.parse(saved) : INITIAL_GREETINGS;
  });

  const [quizResults, setQuizResults] = useState<QuizResult[]>(() => {
    const saved = localStorage.getItem('iyad_birthday_quiz_results');
    return saved ? JSON.parse(saved) : [];
  });

  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isGameOpen, setIsGameOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('iyad_birthday_greetings', JSON.stringify(greetings));
  }, [greetings]);

  useEffect(() => {
    localStorage.setItem('iyad_birthday_quiz_results', JSON.stringify(quizResults));
  }, [quizResults]);

  const handleAddGreeting = (newGreeting: Greeting) => {
    setGreetings(prev => [...prev, newGreeting]);
  };

  const handleQuizComplete = (result: QuizResult) => {
    setQuizResults(prev => [...prev, result].sort((a, b) => b.score - a.score));
  };

  return (
    <div className="min-h-screen font-cairo bg-darker text-gray-100">
      
      {/* 1. Hero Section (Greeting & Image) */}
      <Hero onPlayGame={() => setIsGameOpen(true)} />

      {/* 2. Greetings Section (Wall & Add Button) */}
      <GreetingSection 
        greetings={greetings} 
        onAddGreeting={handleAddGreeting} 
      />

      {/* 3. Leaderboard Section (Quiz Results) - Moved to bottom */}
      <Leaderboard results={quizResults} />

      {/* Footer */}
      <footer className="bg-black py-8 text-center text-gray-600 text-sm border-t border-gray-900">
        <p>Created for Iyad's Birthday 🎉</p>
      </footer>

      {/* Floating Quiz Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setIsQuizOpen(true)}
          className="bg-primary text-white p-4 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:bg-blue-600 hover:scale-110 transition-all duration-300 flex items-center gap-2 group border border-white/10"
        >
          <BrainCircuit className="animate-pulse" />
          <span className="hidden group-hover:inline max-w-0 group-hover:max-w-xs overflow-hidden transition-all whitespace-nowrap px-2 font-bold">
            اختبر صداقتك
          </span>
        </button>
      </div>

      {/* Modals */}
      <QuizModal 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)} 
        onComplete={handleQuizComplete} 
      />

      <GameModal
        isOpen={isGameOpen}
        onClose={() => setIsGameOpen(false)}
        quizResults={quizResults}
      />
    </div>
  );
};

export default App;