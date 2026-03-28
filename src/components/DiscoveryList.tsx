import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, CheckCircle2 } from 'lucide-react';
import { Reaction } from '../data/reactions';

interface DiscoveryListProps {
  discoveredIds: string[];
  allReactions: Reaction[];
}

export const DiscoveryList: React.FC<DiscoveryListProps> = ({ discoveredIds, allReactions }) => {
  const progress = Math.round((discoveredIds.length / allReactions.length) * 100);

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl border-2 border-white/20 p-6 h-full flex flex-col shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-400" />
          Discoveries
        </h2>
        <div className="text-right">
          <p className="text-xs text-white/40 font-bold uppercase tracking-widest">Progress</p>
          <p className="text-lg font-black text-yellow-400">{progress}%</p>
        </div>
      </div>

      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mb-6">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]"
        />
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-2">
        <AnimatePresence mode="popLayout">
          {allReactions.map((reaction) => {
            const isDiscovered = discoveredIds.includes(reaction.id);
            return (
              <motion.div
                key={reaction.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`
                  p-3 rounded-2xl border transition-all duration-300 flex items-center gap-3
                  ${isDiscovered ? 'bg-white/10 border-white/20' : 'bg-black/20 border-white/5 opacity-40 grayscale'}
                `}
              >
                <div className={`
                  w-10 h-10 rounded-xl flex items-center justify-center
                  ${isDiscovered ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-white/20'}
                `}>
                  {isDiscovered ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-lg font-bold">?</span>}
                </div>
                <div className="flex-1">
                  <p className={`font-bold text-sm ${isDiscovered ? 'text-white' : 'text-white/40'}`}>
                    {isDiscovered ? reaction.result : 'Unknown Compound'}
                  </p>
                  {isDiscovered && (
                    <p className="text-[10px] text-white/40 font-mono">{reaction.equation}</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
