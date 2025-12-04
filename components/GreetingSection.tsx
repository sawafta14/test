import React, { useState } from 'react';
import { Send, Plus, X, Quote } from 'lucide-react';
import { Greeting } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface GreetingSectionProps {
  greetings: Greeting[];
  onAddGreeting: (greeting: Greeting) => void;
}

const GreetingSection: React.FC<GreetingSectionProps> = ({ greetings, onAddGreeting }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [cardStyle, setCardStyle] = useState<Greeting['cardStyle']>('simple');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newGreeting: Greeting = {
      id: Date.now().toString(),
      name,
      message,
      cardStyle,
      timestamp: Date.now(),
    };

    onAddGreeting(newGreeting);
    setName('');
    setMessage('');
    setIsModalOpen(false);
  };

  const getCardClasses = (style: Greeting['cardStyle']) => {
    switch (style) {
      case 'gradient':
        return 'bg-gradient-to-br from-indigo-900 to-purple-900 text-white border border-white/10';
      case 'festive':
        return 'bg-slate-800 border-2 border-dashed border-blue-500/30 text-blue-100';
      case 'simple':
      default:
        return 'bg-surface border border-gray-700 text-gray-200';
    }
  };

  return (
    <section className="py-20 px-4 md:px-12 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-right">
            <h2 className="text-4xl font-black text-white mb-2 flex items-center gap-3">
              <Quote className="text-primary rotate-180" />
              لوحة المعايدات
            </h2>
            <p className="text-gray-400">شوف مين تذكرك بكلمة حلوة يا إياد</p>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="group relative px-8 py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:shadow-primary/50 transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <span className="relative flex items-center gap-2">
              <Plus size={20} />
              أضف تهنئة لإياد
            </span>
          </button>
        </div>

        {/* Greetings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {greetings.length === 0 ? (
              <div className="col-span-full py-20 text-center text-gray-500 border border-dashed border-gray-800 rounded-3xl bg-surface/50">
                <p className="text-xl">لسه ما حدا كتب، كون الأول! 🚀</p>
              </div>
            ) : (
              [...greetings].reverse().map((g, i) => (
                <motion.div
                  key={g.id}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`p-6 rounded-2xl relative flex flex-col justify-between min-h-[180px] shadow-xl hover:-translate-y-2 transition-transform duration-300 ${getCardClasses(g.cardStyle)}`}
                >
                  <p className="font-medium text-lg mb-6 leading-relaxed opacity-90">"{g.message}"</p>
                  <div className="flex justify-between items-end pt-4 border-t border-white/5">
                    <span className="font-bold text-accent text-lg">{g.name}</span>
                    <span className="text-xs opacity-50 font-mono">{new Date(g.timestamp).toLocaleDateString('ar-EG')}</span>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Add Greeting Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-surface w-full max-w-lg rounded-3xl border border-gray-700 shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-white">اكتب معايدة</h3>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-400 mb-2">اسمك</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-darker rounded-xl border border-gray-700 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      placeholder="اسمك هنا..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-400 mb-2">رسالتك</label>
                    <textarea 
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 bg-darker rounded-xl border border-gray-700 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all min-h-[120px]"
                      placeholder="اكتب شي حلو..."
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-gray-400 mb-3">اختر ستايل البطاقة</label>
                    <div className="flex gap-4">
                      {(['simple', 'gradient', 'festive'] as const).map((style) => (
                        <button
                          key={style}
                          type="button"
                          onClick={() => setCardStyle(style)}
                          className={`flex-1 h-12 rounded-lg border-2 transition-all transform ${
                            cardStyle === style ? 'border-primary ring-2 ring-primary/20 scale-105' : 'border-gray-700 opacity-60 hover:opacity-100'
                          }`}
                          style={{
                            background: style === 'gradient' ? 'linear-gradient(135deg, #312e81, #581c87)' : style === 'festive' ? '#1e293b' : '#0f172a'
                          }}
                        >
                          {cardStyle === style && <span className="flex justify-center items-center h-full text-white text-xs">مختار</span>}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Send size={20} />
                    نشر المعايدة
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GreetingSection;