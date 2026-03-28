import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { motion, AnimatePresence } from 'motion/react';
import { FlaskConical, Trash2, Zap } from 'lucide-react';
import { Element } from '../data/elements';

interface PlaygroundProps {
  droppedElements: Element[];
  onRemoveElement: (index: number) => void;
  onClear: () => void;
}

export const Playground: React.FC<PlaygroundProps> = ({ droppedElements, onRemoveElement, onClear }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: 'playground',
  });

  return (
    <div 
      ref={setNodeRef}
      className={`
        relative flex-1 bg-white/5 backdrop-blur-sm rounded-3xl border-4 border-dashed 
        transition-all duration-300 flex flex-col items-center justify-center p-8
        ${isOver ? 'border-yellow-400 bg-yellow-400/10 scale-[1.02]' : 'border-white/20'}
      `}
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <FlaskConical className="absolute -top-10 -left-10 w-64 h-64 rotate-12" />
        <Zap className="absolute -bottom-10 -right-10 w-64 h-64 -rotate-12" />
      </div>

      <AnimatePresence mode="popLayout">
        {droppedElements.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center space-y-4 z-10"
          >
            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-white/20">
              <FlaskConical className="w-12 h-12 text-white/40" />
            </div>
            <h3 className="text-2xl font-bold text-white">The Lab is Empty!</h3>
            <p className="text-white/50 max-w-xs">Drag elements from the left and drop them here to start an experiment.</p>
          </motion.div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-6 z-10">
            {droppedElements.map((element, index) => (
              <React.Fragment key={`${element.symbol}-${index}`}>
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="relative group"
                >
                  <div className={`${element.color} w-24 h-24 rounded-2xl shadow-2xl flex flex-col items-center justify-center border-4 border-white/30`}>
                    <span className="text-xs absolute top-2 left-2 text-white/70 font-bold">{element.number}</span>
                    <span className="text-3xl font-bold text-white">{element.symbol}</span>
                    <span className="text-[10px] text-white/80 font-medium uppercase">{element.name}</span>
                  </div>
                  
                  <button 
                    onClick={() => onRemoveElement(index)}
                    className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
                
                {index < droppedElements.length - 1 && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-4xl font-bold text-white/30"
                  >
                    +
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </AnimatePresence>

      {droppedElements.length > 0 && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={onClear}
          className="absolute bottom-8 px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-bold border border-white/20 transition-colors flex items-center gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Clear Experiment
        </motion.button>
      )}
    </div>
  );
};
