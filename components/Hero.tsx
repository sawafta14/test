import React from 'react';
import { PartyPopper, Sparkles, Gamepad2, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onPlayGame: () => void;
}

const Hero: React.FC<HeroProps> = ({ onPlayGame }) => {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(59,130,246,0.15),transparent_70%)]"></div>
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-[20%] right-[20%] w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        
        {/* Game Button for Iyad */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPlayGame}
          className="mb-8 px-6 py-2 rounded-full border border-primary/50 bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all flex items-center gap-2 backdrop-blur-md shadow-[0_0_15px_rgba(59,130,246,0.5)]"
        >
          <Gamepad2 size={18} />
          <span>إضغط هنا للعب (خاص لإياد)</span>
        </motion.button>

        {/* Image Container with Glow */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-darker bg-darker">
            {/* Using the image provided in prompt description context - Choso style */}
            <img 
              src="IMG_8297.jpg" 
              alt="Iyad Anime Style" 
              className="w-full h-full object-cover transform hover:scale-110 transition-duration-500"
            />
          </div>
          <motion.div 
            className="absolute -bottom-4 -right-4 bg-darker p-2 rounded-full border border-gray-700"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <PartyPopper size={32} className="text-yellow-400" />
          </motion.div>
        </motion.div>

        {/* Name & Title */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 tracking-tight drop-shadow-2xl mb-6"
        >
          إياد
        </motion.h1>

        {/* Message Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass p-8 md:p-10 rounded-3xl max-w-3xl border-t border-white/10 shadow-2xl relative"
        >
          <Sparkles className="absolute -top-6 -left-6 text-yellow-400 w-12 h-12 animate-pulse" />
          <p className="text-xl md:text-2xl leading-relaxed text-gray-300 font-medium">
            "كل عام وانت بالف خير يا <span className="text-primary font-bold">إياد</span>، بتمنى إنه أول يوم بعمرك الجديد يكون بداية خير عليك وبداية جديدة إلك لتحقق فيها أحلامك والأشياء اللي ودّك تسويها.
            انت شخصية لطيفة ومحبوبة وبكمي شوي، وشخص بستاهل الأحسن دائمًا."
          </p>
          <div className="mt-6 flex justify-center items-center gap-4">
             <div className="h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent flex-1"></div>
             <span className="text-2xl font-bold text-white tracking-widest uppercase">Happy Birthday</span>
             <div className="h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent flex-1"></div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 opacity-50"
      >
        <ChevronDown size={32} />
      </motion.div>
    </div>
  );
};

export default Hero;