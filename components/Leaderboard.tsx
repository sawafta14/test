import React from 'react';
import { QuizResult } from '../types';
import { Trophy, Medal, AlertCircle } from 'lucide-react';

interface LeaderboardProps {
  results: QuizResult[];
}

const Leaderboard: React.FC<LeaderboardProps> = ({ results }) => {
  return (
    <div className="py-20 px-4 bg-darker border-t border-gray-800">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
           <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
           <h2 className="text-3xl md:text-4xl font-black text-white mb-2">
            معدل معرفتك لإياد
          </h2>
          <p className="text-gray-400">مين أكثر واحد بيعرف عن إياد؟</p>
        </div>
        
        {results.length === 0 ? (
          <div className="bg-surface p-8 rounded-2xl text-center border border-gray-800 opacity-70">
            <AlertCircle className="w-10 h-10 text-gray-500 mx-auto mb-3" />
            <p className="text-gray-400">لسه ما حدا جرب الاختبار، كون الأول!</p>
          </div>
        ) : (
          <div className="bg-surface rounded-3xl shadow-2xl border border-gray-700 overflow-hidden">
            <div className="p-4 bg-gray-800/50 border-b border-gray-700 grid grid-cols-12 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <div className="col-span-2 text-center">المركز</div>
              <div className="col-span-6">الاسم</div>
              <div className="col-span-4 text-left">النتيجة</div>
            </div>
            
            {results.map((result, index) => {
              const isTop3 = index < 3;
              return (
                <div 
                  key={index} 
                  className={`grid grid-cols-12 items-center p-4 border-b border-gray-700/50 last:border-none hover:bg-white/5 transition-colors ${isTop3 ? 'bg-gradient-to-r from-primary/5 to-transparent' : ''}`}
                >
                  <div className="col-span-2 flex justify-center">
                    {index === 0 ? (
                      <span className="text-2xl">🥇</span>
                    ) : index === 1 ? (
                      <span className="text-2xl">🥈</span>
                    ) : index === 2 ? (
                      <span className="text-2xl">🥉</span>
                    ) : (
                      <span className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 font-bold text-sm border border-gray-700">
                        {index + 1}
                      </span>
                    )}
                  </div>
                  
                  <div className="col-span-6 font-bold text-white text-lg truncate pr-2">
                    {result.name}
                  </div>
                  
                  <div className="col-span-4 flex flex-col items-end">
                    <span className="font-mono font-bold text-accent text-xl">{result.percentage}%</span>
                    <span className="text-xs text-gray-500">
                      ({result.score} من {result.totalQuestions})
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;