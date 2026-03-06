import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Flame } from 'lucide-react';
import { mockMemes, Meme } from '../data/mockData';
import { cn } from '../lib/utils';

export default function Home() {
  const [memes, setMemes] = useState<Meme[]>(mockMemes);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  const currentMeme = memes[0];

  const handleAction = (action: 'left' | 'right') => {
    if (!currentMeme) return;
    setDirection(action);
    setTimeout(() => {
      setMemes((prev) => prev.slice(1));
      setDirection(null);
    }, 300); // Wait for animation
  };

  if (!currentMeme) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-4"
        >
          <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
            <Flame className="w-12 h-12 text-slate-600" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-300">Мемы закончились!</h2>
          <p className="text-slate-500">Ты посмотрел все новые мемы. Возвращайся позже.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 overflow-hidden">
      <div className="relative w-full max-w-md aspect-[3/4] sm:aspect-[4/5] flex flex-col justify-end">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentMeme.id}
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0, x: 0, rotate: 0 }}
            exit={{ 
              x: direction === 'left' ? -300 : direction === 'right' ? 300 : 0,
              y: direction ? 100 : 0,
              rotate: direction === 'left' ? -15 : direction === 'right' ? 15 : 0,
              opacity: 0,
              scale: 0.9
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden bg-slate-900 border border-white/10 shadow-2xl shadow-black/50 flex flex-col"
          >
            {/* Meme Content */}
            <div className="flex-1 relative bg-black/40 flex items-center justify-center p-6">
              {currentMeme.type === 'image' ? (
                <img 
                  src={currentMeme.content} 
                  alt="Meme" 
                  className="w-full h-full object-contain rounded-xl"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="text-2xl sm:text-3xl font-medium text-center leading-relaxed text-slate-200">
                  {currentMeme.content}
                </div>
              )}
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-xs font-semibold tracking-wider uppercase text-slate-300">
                {currentMeme.category}
              </div>
            </div>
            
            {/* Gradient Overlay for bottom */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex items-center gap-6 z-10">
        <button
          onClick={() => handleAction('left')}
          className={cn(
            "group relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center",
            "bg-slate-800/80 backdrop-blur-md border border-slate-700/50",
            "hover:scale-110 active:scale-95 hover:bg-red-950/50 hover:border-red-500/30",
            "transition-all duration-300 ease-out shadow-xl"
          )}
        >
          <X className="w-8 h-8 sm:w-10 sm:h-10 text-slate-400 group-hover:text-red-500 transition-colors" />
        </button>

        <button
          onClick={() => handleAction('right')}
          className={cn(
            "group relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center",
            "bg-gradient-to-br from-orange-500 to-red-600",
            "hover:scale-110 active:scale-95",
            "transition-all duration-300 ease-out shadow-[0_0_40px_-10px_rgba(249,115,22,0.8)]",
            "hover:shadow-[0_0_60px_-10px_rgba(249,115,22,1)]"
          )}
        >
          <div className="absolute inset-1 rounded-full border border-white/20 pointer-events-none" />
          <Flame className="w-10 h-10 sm:w-12 sm:h-12 text-white fill-white/20 group-hover:fill-white/40 transition-all" />
        </button>
      </div>
    </div>
  );
}
