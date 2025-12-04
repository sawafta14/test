import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Heart, Users, Crown } from 'lucide-react';
import { QuizResult } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface GameModalProps {
  isOpen: boolean;
  onClose: () => void;
  quizResults: QuizResult[];
}

interface Item {
  id: number;
  x: number;
  y: number;
  type: 'good' | 'bad';
  speed: number;
}

const GameModal: React.FC<GameModalProps> = ({ isOpen, onClose, quizResults }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);
  const playerX = useRef(50);
  const items = useRef<Item[]>([]);
  const scoreRef = useRef(0);
  
  // Game constants
  const PLAYER_WIDTH = 60;
  const PLAYER_HEIGHT = 60;
  const ITEM_SIZE = 30;
  const WIN_SCORE = 300; // Score to trigger friend selection

  useEffect(() => {
    if (isOpen) {
      resetGame();
    } else {
      setIsPlaying(false);
      cancelAnimationFrame(requestRef.current);
    }
  }, [isOpen]);

  const resetGame = () => {
    setScore(0);
    scoreRef.current = 0;
    setIsPlaying(false);
    setIsWon(false);
    setSelectedFriend(null);
  };

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    scoreRef.current = 0;
    items.current = [];
    playerX.current = canvasRef.current ? canvasRef.current.width / 2 : 150;
    gameLoop();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!canvasRef.current || !isPlaying) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    playerX.current = Math.max(0, Math.min(x - PLAYER_WIDTH / 2, canvasRef.current.width - PLAYER_WIDTH));
  };

  const handleTouchMove = (e: React.TouchEvent) => {
     if (!canvasRef.current || !isPlaying) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    playerX.current = Math.max(0, Math.min(x - PLAYER_WIDTH / 2, canvasRef.current.width - PLAYER_WIDTH));
  }

  const gameLoop = () => {
    // Win Condition Check
    if (scoreRef.current >= WIN_SCORE) {
        setIsPlaying(false);
        setIsWon(true);
        cancelAnimationFrame(requestRef.current);
        return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Spawn items
    if (Math.random() < 0.03) {
      items.current.push({
        id: Math.random(),
        x: Math.random() * (canvas.width - ITEM_SIZE),
        y: -ITEM_SIZE,
        type: Math.random() > 0.2 ? 'good' : 'bad', // 80% good items
        speed: 2 + Math.random() * 3
      });
    }

    // Update Items
    items.current.forEach(item => {
      item.y += item.speed;
    });

    // Collision Detection
    items.current = items.current.filter(item => {
      // Check collision with player
      if (
        item.y + ITEM_SIZE > canvas.height - PLAYER_HEIGHT &&
        item.y < canvas.height &&
        item.x < playerX.current + PLAYER_WIDTH &&
        item.x + ITEM_SIZE > playerX.current
      ) {
        if (item.type === 'good') {
          scoreRef.current += 10;
        } else {
          scoreRef.current = Math.max(0, scoreRef.current - 50);
        }
        setScore(scoreRef.current);
        return false; // Remove item
      }
      
      // Remove if off screen
      if (item.y > canvas.height) return false;
      return true;
    });

    // Draw Player (A Blue Box representing Cursed Energy User)
    ctx.fillStyle = '#3b82f6';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#3b82f6';
    ctx.fillRect(playerX.current, canvas.height - PLAYER_HEIGHT, PLAYER_WIDTH, PLAYER_HEIGHT);
    ctx.shadowBlur = 0;

    // Draw Face on Player
    ctx.fillStyle = 'white';
    ctx.fillRect(playerX.current + 15, canvas.height - PLAYER_HEIGHT + 20, 10, 10);
    ctx.fillRect(playerX.current + 35, canvas.height - PLAYER_HEIGHT + 20, 10, 10);

    // Draw Items
    items.current.forEach(item => {
      ctx.beginPath();
      if (item.type === 'good') {
        // Red Orb (Blood Manipulation)
        ctx.fillStyle = '#ef4444';
        ctx.arc(item.x + ITEM_SIZE/2, item.y + ITEM_SIZE/2, ITEM_SIZE/2, 0, Math.PI * 2);
      } else {
        // Ghost/Curse (Bad)
        ctx.fillStyle = '#64748b';
        ctx.rect(item.x, item.y, ITEM_SIZE, ITEM_SIZE);
      }
      ctx.fill();
    });

    requestRef.current = requestAnimationFrame(gameLoop);
  };

  // Extract unique names from quiz results
  const participants = Array.from(new Set(quizResults.map(r => r.name)));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm">
      <AnimatePresence>
        <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative bg-surface p-4 rounded-3xl border border-gray-700 max-w-md w-full overflow-hidden"
        >
            <button onClick={onClose} className="absolute top-4 right-4 bg-red-500/20 hover:bg-red-500 text-red-500 hover:text-white p-2 rounded-full transition-all z-20">
            <X size={20} />
            </button>
            
            {/* Header */}
            <div className="text-center mb-4 pt-2">
                {!isWon ? (
                    <>
                        <h3 className="text-xl font-bold text-white mb-1">جمع الكرات الحمراء 🔴</h3>
                        <p className="text-xs text-gray-400">اوصل للرقم {WIN_SCORE} لتختار صديقك المفضل</p>
                        <div className="mt-2 text-3xl font-black text-primary font-mono">{score} / {WIN_SCORE}</div>
                    </>
                ) : (
                    <div className="animate-pulse">
                        <h3 className="text-2xl font-black text-yellow-400 mb-1">🎉 Brother! 🎉</h3>
                        <p className="text-sm text-gray-300">أثبتت قوتك، الآن اختر صديقك</p>
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div className="relative overflow-hidden rounded-xl bg-darker border-2 border-gray-800 min-h-[400px]">
                
                {/* GAME CANVAS */}
                {!isWon && (
                    <>
                        {!isPlaying && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-10 backdrop-blur-sm">
                            <button 
                                onClick={startGame}
                                className="bg-primary hover:bg-blue-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 animate-bounce shadow-lg shadow-blue-500/30"
                            >
                                <Play size={20} /> ابدأ اللعب
                            </button>
                        </div>
                        )}
                        <canvas 
                            ref={canvasRef}
                            width={350}
                            height={400}
                            className="w-full h-full block cursor-none touch-none"
                            onMouseMove={handleMouseMove}
                            onTouchMove={handleTouchMove}
                        />
                    </>
                )}

                {/* WIN SCREEN - SELECTION */}
                {isWon && !selectedFriend && (
                    <div className="absolute inset-0 p-6 flex flex-col items-center overflow-y-auto">
                        <Crown className="text-yellow-500 w-16 h-16 mb-4 animate-bounce" />
                        <h4 className="text-white text-lg font-bold mb-4 text-center">مين هو الـ Besto Friendo؟</h4>
                        
                        {participants.length > 0 ? (
                            <div className="grid grid-cols-1 w-full gap-3">
                                {participants.map((name, idx) => (
                                    <motion.button
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        onClick={() => setSelectedFriend(name)}
                                        className="w-full p-4 bg-gray-800 hover:bg-primary border border-gray-700 hover:border-primary text-white rounded-xl font-bold transition-all flex items-center justify-between group"
                                    >
                                        <span>{name}</span>
                                        <Heart className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                                    </motion.button>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center text-gray-400 mt-10">
                                <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <p>لسه ما حدا شارك بالاختبار للأسف!</p>
                                <p className="text-xs mt-2">بس أكيد كلهم بيحبوك</p>
                            </div>
                        )}
                    </div>
                )}

                {/* FINAL SELECTION DISPLAY */}
                {isWon && selectedFriend && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-center p-6">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, damping: 10 }}
                        >
                            <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_50px_rgba(255,255,255,0.3)]">
                                <img 
                                    src="https://media1.tenor.com/m/Xv3g7k9y5QIAAAAC/choso-jjk.gif" 
                                    alt="Choso" 
                                    className="w-full h-full object-cover rounded-full opacity-80"
                                />
                            </div>
                        </motion.div>
                        
                        <h2 className="text-gray-300 font-medium text-lg mb-2">MY BEST BROTHER</h2>
                        <motion.h1 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-8"
                        >
                            {selectedFriend}
                        </motion.h1>
                        
                        <button 
                            onClick={onClose}
                            className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold transition-colors border border-white/20"
                        >
                            إغلاق
                        </button>
                    </div>
                )}

            </div>
            {!isWon && (
                <p className="text-center text-xs text-gray-500 mt-4">حرك الماوس أو إصبعك للتحكم</p>
            )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default GameModal;