import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Beaker, Sparkles, Wind, Droplets, Info } from 'lucide-react';
import { Reaction } from '../data/reactions';

interface ReactionPanelProps {
  reaction: Reaction | null;
  isChecking: boolean;
}

export const ReactionPanel: React.FC<ReactionPanelProps> = ({ reaction, isChecking }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'explosive': return <Sparkles className="w-8 h-8 text-orange-400" />;
      case 'gas': return <Wind className="w-8 h-8 text-blue-300" />;
      case 'liquid': return <Droplets className="w-8 h-8 text-blue-500" />;
      default: return <Beaker className="w-8 h-8 text-green-400" />;
    }
  };

  return (
    <div className={`
      bg-white/10 backdrop-blur-xl rounded-3xl border-2 border-white/20 p-6 h-full flex flex-col shadow-2xl transition-all duration-300
      ${reaction?.type === 'explosive' ? 'animate-shake border-orange-500/50 shadow-orange-500/20' : ''}
    `}>
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="bg-green-400 text-black px-3 py-1 rounded-lg text-sm">02</span>
        Reaction Output
      </h2>

      <div className="flex-1 flex items-center justify-center min-h-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {isChecking ? (
            <motion.div
              key="checking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [0, -8, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                    className="w-2.5 h-2.5 bg-yellow-400 rounded-full"
                  />
                ))}
              </div>
              <p className="text-white/60 text-xs font-medium italic">Mixing elements...</p>
            </motion.div>
          ) : reaction ? (
            <motion.div
              key={reaction.id}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="w-full space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-0.5">
                  <span className={`
                    px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider
                    ${reaction.type === 'explosive' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 
                      reaction.type === 'gas' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                      'bg-green-500/20 text-green-400 border border-green-500/30'}
                  `}>
                    {reaction.type} Reaction
                  </span>
                  <h3 className="text-2xl font-black text-white tracking-tight truncate max-w-[200px]">
                    {reaction.result}
                  </h3>
                </div>
                <div className="p-2 bg-white/5 rounded-xl border border-white/10">
                  {getIcon(reaction.type)}
                </div>
              </div>

              {reaction.imageUrl && reaction.result !== "No Chemical Reaction" && (
                <div className="h-24 rounded-xl overflow-hidden border border-white/10 shadow-lg">
                  <img 
                    src={reaction.imageUrl.includes('picsum.photos') 
                      ? `https://loremflickr.com/400/300/chemistry,${encodeURIComponent(reaction.result)}` 
                      : reaction.imageUrl} 
                    alt={reaction.result} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              <div className="bg-black/20 rounded-xl p-2.5 border border-white/5">
                <p className="text-[9px] text-white/40 font-bold uppercase tracking-widest mb-0.5">Equation</p>
                <p className="text-lg font-mono text-yellow-400 font-bold truncate">
                  {reaction.equation}
                </p>
              </div>

              <div className="flex gap-2">
                <div className="p-1.5 bg-white/5 rounded-lg h-fit">
                  <Info className="w-3.5 h-3.5 text-white/40" />
                </div>
                <p className="text-white/80 leading-snug text-[11px] line-clamp-3">
                  {reaction.explanation}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-2 opacity-30"
            >
              <Beaker className="w-10 h-10 mx-auto mb-1" />
              <p className="text-xs font-medium">No reaction detected yet</p>
              <p className="text-[9px] uppercase tracking-widest">Try combining 2 or more elements</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
