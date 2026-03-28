/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { DndContext, DragEndEvent, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { FlaskConical, Sparkles, BookOpen, RotateCcw } from 'lucide-react';

import { PeriodicTable } from './components/PeriodicTable';
import { Playground } from './components/Playground';
import { ReactionPanel } from './components/ReactionPanel';
import { DiscoveryList } from './components/DiscoveryList';
import { HistoryPage } from './components/HistoryPage';
import { Element, elements as elementsData } from './data/elements';
import { Reaction, reactions as reactionsData } from './data/reactions';
import { predictReaction } from './services/geminiService';

export default function App() {
  const [droppedElements, setDroppedElements] = useState<Element[]>([]);
  const [currentReaction, setCurrentReaction] = useState<Reaction | null>(null);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);
  const [customReactions, setCustomReactions] = useState<Reaction[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState<'lab' | 'history'>('lab');

  // Load discovered reactions and custom reactions from localStorage
  useEffect(() => {
    const savedIds = localStorage.getItem('chemplayground_discoveries');
    const savedCustom = localStorage.getItem('chemplayground_custom_reactions');
    if (savedIds) setDiscoveredIds(JSON.parse(savedIds));
    if (savedCustom) setCustomReactions(JSON.parse(savedCustom));
  }, []);

  // Save discovered reactions and custom reactions to localStorage
  useEffect(() => {
    localStorage.setItem('chemplayground_discoveries', JSON.stringify(discoveredIds));
    localStorage.setItem('chemplayground_custom_reactions', JSON.stringify(customReactions));
  }, [discoveredIds, customReactions]);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: { distance: 10 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 250, tolerance: 5 },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { over, active } = event;

    if (over && over.id === 'playground') {
      const element = active.data.current as Element;
      if (element) {
        setDroppedElements((prev) => [...prev, element]);
      }
    }
  };

  const checkReaction = useCallback(async () => {
    if (droppedElements.length < 2) {
      setCurrentReaction(null);
      return;
    }

    setIsChecking(true);
    
    const currentSymbols = droppedElements.map(e => e.symbol).sort();
    
    // 1. Check static data
    const allKnownReactions = [...reactionsData, ...customReactions];
    const foundReaction = allKnownReactions.find(reaction => {
      const reactionSymbols = [...reaction.elements].sort();
      return reactionSymbols.every(symbol => currentSymbols.includes(symbol)) &&
             currentSymbols.every(symbol => reactionSymbols.includes(symbol));
    });

    if (foundReaction) {
      setCurrentReaction(foundReaction);
      playReactionSound(foundReaction.type);
      if (!discoveredIds.includes(foundReaction.id)) {
        setDiscoveredIds(prev => [...prev, foundReaction.id]);
        triggerSuccessEffect();
      }
      setIsChecking(false);
    } else {
      // 2. Fallback to Gemini for real-time prediction
      const predicted = await predictReaction(currentSymbols);
      if (predicted) {
        setCurrentReaction(predicted);
        
        if (predicted.result !== "No Chemical Reaction") {
          playReactionSound(predicted.type);
          
          // Add to custom reactions if not already there
          if (!customReactions.find(r => r.id === predicted.id)) {
            setCustomReactions(prev => [...prev, predicted]);
          }
          
          if (!discoveredIds.includes(predicted.id)) {
            setDiscoveredIds(prev => [...prev, predicted.id]);
            triggerSuccessEffect();
          }
        }
      } else {
        setCurrentReaction(null);
      }
      setIsChecking(false);
    }
  }, [droppedElements, discoveredIds, customReactions]);

  useEffect(() => {
    checkReaction();
  }, [droppedElements, checkReaction]);

  const triggerSuccessEffect = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#fbbf24', '#34d399', '#60a5fa', '#f87171']
    });
    playSuccessSound();
  };

  const playSuccessSound = () => {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.5);
  };

  const playReactionSound = (type: string) => {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    if (type === 'explosive') {
      // Noise-like sound for explosion
      const bufferSize = audioCtx.sampleRate * 0.5;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1000, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 0.5);
      
      noise.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      
      noise.start();
    } else {
      // Bubble/Glow sound
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(type === 'gas' ? 880 : 220, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(type === 'gas' ? 440 : 440, audioCtx.currentTime + 0.3);
      
      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.4);
    }
  };

  const removeElement = (index: number) => {
    setDroppedElements(prev => prev.filter((_, i) => i !== index));
  };

  const clearExperiment = () => {
    setDroppedElements([]);
    setCurrentReaction(null);
  };

  const resetProgress = () => {
    if (window.confirm("Are you sure you want to reset all your discoveries?")) {
      setDiscoveredIds([]);
      setCustomReactions([]);
      localStorage.removeItem('chemplayground_discoveries');
      localStorage.removeItem('chemplayground_custom_reactions');
    }
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="h-screen w-screen bg-[#0f172a] flex flex-col p-4 md:p-6 gap-6 font-sans select-none overflow-hidden">
        
        {/* Header */}
        <header className="flex items-center justify-between px-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(250,204,21,0.3)] rotate-3">
              <FlaskConical className="w-7 h-7 text-black" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight flex items-center gap-2">
                ChemPlayground
                <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
              </h1>
              <p className="text-white/40 text-[10px] uppercase font-bold tracking-[0.2em]">The Ultimate Science Lab for Kids</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <nav className="flex bg-white/5 p-1 rounded-2xl border border-white/10 mr-4">
              <button 
                onClick={() => setActiveTab('lab')}
                className={`px-6 py-2 rounded-xl text-sm font-black transition-all ${activeTab === 'lab' ? 'bg-yellow-400 text-black shadow-lg' : 'text-white/40 hover:text-white'}`}
              >
                LAB
              </button>
              <button 
                onClick={() => setActiveTab('history')}
                className={`px-6 py-2 rounded-xl text-sm font-black transition-all ${activeTab === 'history' ? 'bg-yellow-400 text-black shadow-lg' : 'text-white/40 hover:text-white'}`}
              >
                ARCHIVE
              </button>
            </nav>
            <button 
              onClick={() => setShowWelcome(true)}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors"
              title="How to play"
            >
              <BookOpen className="w-5 h-5 text-white/60" />
            </button>
            <button 
              onClick={resetProgress}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors"
              title="Reset Progress"
            >
              <RotateCcw className="w-5 h-5 text-white/60" />
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col gap-6 min-h-0">
          
          {activeTab === 'lab' ? (
            <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0 overflow-hidden">
              {/* Left: Periodic Table (Flexible but with a minimum presence) */}
              <section className="flex-[1.8] min-h-0 min-w-0">
                <PeriodicTable />
              </section>

              {/* Right: Playground & Reaction Panel (Stable width) */}
              <section className="flex-1 min-h-0 min-w-[400px] flex flex-col gap-6">
                <div className="h-[45%] min-h-[250px]">
                  <Playground 
                    droppedElements={droppedElements} 
                    onRemoveElement={removeElement}
                    onClear={clearExperiment}
                  />
                </div>
                <div className="flex-1 flex flex-col gap-6 min-h-0">
                  <div className="flex-1 min-h-0">
                    <ReactionPanel reaction={currentReaction} isChecking={isChecking} />
                  </div>
                  <div className="h-[180px] flex-shrink-0">
                    <DiscoveryList discoveredIds={discoveredIds} allReactions={[...reactionsData, ...customReactions]} />
                  </div>
                </div>
              </section>
            </div>
          ) : (
            <HistoryPage discoveredIds={discoveredIds} allReactions={[...reactionsData, ...customReactions]} />
          )}

        </main>

        {/* Welcome Modal */}
        <AnimatePresence>
          {showWelcome && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-[#1e293b] max-w-lg w-full rounded-[40px] border-4 border-yellow-400 p-10 text-center shadow-[0_0_50px_rgba(250,204,21,0.2)]"
              >
                <div className="w-24 h-24 bg-yellow-400 rounded-[30px] flex items-center justify-center mx-auto mb-8 rotate-6">
                  <FlaskConical className="w-12 h-12 text-black" />
                </div>
                <h2 className="text-4xl font-black text-white mb-4">Welcome, Scientist!</h2>
                <p className="text-white/70 text-lg mb-8 leading-relaxed">
                  Ready to discover the secrets of the universe? Drag elements from the library and drop them into the lab to see what happens!
                </p>
                <div className="grid grid-cols-2 gap-4 mb-10">
                  <div className="bg-white/5 p-4 rounded-3xl border border-white/10">
                    <p className="text-yellow-400 font-black text-2xl mb-1">{elementsData.length}</p>
                    <p className="text-white/40 text-[10px] uppercase font-bold">Elements</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-3xl border border-white/10">
                    <p className="text-green-400 font-black text-2xl mb-1">{reactionsData.length}+</p>
                    <p className="text-white/40 text-[10px] uppercase font-bold">Reactions</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowWelcome(false)}
                  className="w-full py-5 bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xl rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-lg"
                >
                  LET'S EXPERIMENT!
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </DndContext>
  );
}
