import React, { useState } from 'react';
import { X, CheckCircle, HelpCircle, Trophy, ChevronLeft } from 'lucide-react';
import { Question, QuizResult } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "في أي عام وُلد إياد؟",
    options: ["2004", "2005", "2006", "2007"],
    correctAnswer: "2006"
  },
  {
    id: 2,
    text: "من أي مدينة هو؟",
    options: ["الرياض", "جدة", "الدمام", "جيزان"],
    correctAnswer: "جيزان"
  },
  {
    id: 3,
    text: "إلى أي قسم إداري ينتمي؟",
    options: ["السبورت", "الفعاليات", "الألعاب"],
    correctAnswer: "الألعاب"
  },
  {
    id: 4,
    text: "صفة من صفات إياد؟",
    options: ["عصبي", "انطوائي", "صديق الكل", "رسمي"],
    correctAnswer: "صديق الكل"
  },
  {
    id: 5,
    text: "كلمته المفضلة؟",
    options: ["Legend", "Immortal", "Happy", "Bro"],
    correctAnswer: "Immortal"
  },
  {
    id: 6,
    text: "ما الشيء الذي يعشقه إياد؟",
    options: ["الواقع", "الوهم", "العمل", "الدراسة"],
    correctAnswer: "الوهم"
  },
  {
    id: 7,
    text: "صفة أخرى مشهور فيها؟",
    options: ["Realistic", "Delusional", "Pessimistic", "Optimistic"],
    correctAnswer: "Delusional"
  },
  {
    id: 8,
    text: "سلسلة ألعاب يحبها؟",
    options: ["Silent Hill", "Resident Evil", "FIFA", "Call of Duty"],
    correctAnswer: "Resident Evil"
  },
  {
    id: 9,
    text: "شخصية يحبها؟",
    options: ["Gojo", "Sukuna", "Choso", "Itadori"],
    correctAnswer: "Choso"
  }
];

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (result: QuizResult) => void;
}

const QuizModal: React.FC<QuizModalProps> = ({ isOpen, onClose, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [userName, setUserName] = useState('');
  const [quizFinished, setQuizFinished] = useState(false);

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowIntro(true);
    setQuizFinished(false);
    setUserName('');
  };

  const handleStart = () => {
    if (userName.trim()) {
      setShowIntro(false);
    }
  };

  const handleAnswer = (option: string) => {
    const isCorrect = option === QUESTIONS[currentQuestionIndex].correctAnswer;
    const newScore = isCorrect ? score + 1 : score;
    setScore(newScore);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentQuestionIndex(prev => prev + 1), 300);
    } else {
      // Finish
      setQuizFinished(true);
      onComplete({
        name: userName,
        score: newScore,
        totalQuestions: QUESTIONS.length,
        percentage: Math.round((newScore / QUESTIONS.length) * 100)
      });
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 50 }}
          className="bg-surface w-full max-w-lg rounded-3xl border border-gray-700 shadow-2xl relative overflow-hidden z-10"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
          <button 
            onClick={() => { onClose(); resetQuiz(); }} 
            className="absolute top-4 left-4 p-2 hover:bg-white/10 rounded-full transition-colors z-20"
          >
            <X size={24} className="text-gray-400 hover:text-white" />
          </button>

          {showIntro ? (
            <div className="p-8 text-center space-y-8">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto ring-4 ring-primary/20">
                <HelpCircle size={48} className="text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-white mb-2">اختبار الصداقة</h2>
                <p className="text-gray-400">كم بتعرف عن إياد؟ ورجينا شطارتك.</p>
              </div>
              
              <div className="text-right">
                <label className="text-sm font-bold text-primary block mb-2">سجل اسمك</label>
                <input 
                  type="text" 
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-4 py-4 bg-darker rounded-xl border border-gray-700 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none text-right placeholder-gray-600"
                  placeholder="الاسم"
                />
              </div>

              <button 
                onClick={handleStart}
                disabled={!userName.trim()}
                className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-all active:scale-95"
              >
                ابدأ الاختبار
              </button>
            </div>
          ) : quizFinished ? (
            <div className="p-8 text-center space-y-6">
              <div className="w-32 h-32 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse ring-4 ring-yellow-500/20">
                <Trophy size={64} className="text-yellow-500" />
              </div>
              <h2 className="text-3xl font-black text-white">النتيجة النهائية</h2>
              
              <div className="flex justify-center items-end gap-2 my-4">
                <span className="text-6xl font-black text-primary">{Math.round((score / QUESTIONS.length) * 100)}</span>
                <span className="text-2xl text-gray-500 font-bold mb-2">%</span>
              </div>
              
              <p className="text-gray-300 text-lg">
                يا <span className="text-white font-bold">{userName}</span>، جبت {score} من {QUESTIONS.length}
              </p>
              
              <button 
                onClick={() => { onClose(); }} 
                className="w-full py-4 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-bold transition-colors"
              >
                إغلاق ورؤية الترتيب
              </button>
            </div>
          ) : (
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <div className="text-sm font-bold text-gray-500 flex items-center gap-2">
                   السؤال {currentQuestionIndex + 1} <span className="text-gray-700">/</span> {QUESTIONS.length}
                </div>
                <div className="h-2 w-24 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
                        className="h-full bg-primary"
                    />
                </div>
              </div>

              <motion.div
                key={currentQuestionIndex}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="min-h-[100px] mb-6"
              >
                <h3 className="text-2xl font-bold text-white leading-relaxed">
                  {QUESTIONS[currentQuestionIndex].text}
                </h3>
              </motion.div>

              <div className="space-y-3">
                {QUESTIONS[currentQuestionIndex].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option)}
                    className="w-full p-5 rounded-xl border border-gray-700 bg-darker hover:border-primary hover:bg-primary/10 transition-all text-right text-gray-300 font-medium active:scale-95 flex items-center justify-between group"
                  >
                    <span>{option}</span>
                    <ChevronLeft size={20} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default QuizModal;