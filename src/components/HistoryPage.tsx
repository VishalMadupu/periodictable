import React from 'react';
import { motion } from 'motion/react';
import { Reaction } from '../data/reactions';
import { FlaskConical, Beaker, Info } from 'lucide-react';

interface HistoryPageProps {
  discoveredIds: string[];
  allReactions: Reaction[];
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ discoveredIds, allReactions }) => {
  const discoveredReactions = allReactions.filter(r => discoveredIds.includes(r.id));

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <h2 className="text-4xl font-black text-white mb-2 flex items-center gap-4">
            <Beaker className="w-10 h-10 text-yellow-400" />
            Experiment Archive
          </h2>
          <p className="text-white/60 text-lg">A collection of all your successful chemical discoveries.</p>
        </header>

        {discoveredReactions.length === 0 ? (
          <div className="bg-white/5 border-2 border-dashed border-white/10 rounded-[40px] p-20 text-center">
            <FlaskConical className="w-20 h-20 text-white/10 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-white/40">No experiments conducted yet!</h3>
            <p className="text-white/20">Head back to the lab and start mixing elements.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {discoveredReactions.map((reaction, index) => (
              <motion.div
                key={reaction.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-[32px] border-2 border-white/20 overflow-hidden shadow-2xl group"
              >
                {reaction.imageUrl && (
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={reaction.imageUrl.includes('picsum.photos') 
                        ? `https://loremflickr.com/400/300/chemistry,${encodeURIComponent(reaction.result)}` 
                        : reaction.imageUrl} 
                      alt={reaction.result} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-6">
                      <span className="px-3 py-1 bg-yellow-400 text-black text-[10px] font-black rounded-full uppercase tracking-widest">
                        {reaction.type}
                      </span>
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-2xl font-black text-white mb-1">{reaction.result}</h3>
                  <code className="text-yellow-400 font-mono text-sm block mb-4">{reaction.equation}</code>
                  <p className="text-white/70 text-sm leading-relaxed mb-6">
                    {reaction.explanation}
                  </p>
                  <div className="flex items-center gap-2 text-white/40 text-[10px] font-bold uppercase tracking-widest">
                    <Info className="w-3 h-3" />
                    Discovered via {reaction.id.startsWith('gen_') ? 'AI Prediction' : 'Standard Lab'}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
