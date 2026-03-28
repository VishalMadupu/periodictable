import React from 'react';
import { elements } from '../data/elements';
import { ElementCard } from './ElementCard';

export const PeriodicTable: React.FC = () => {
  const mainElements = elements.filter(e => e.period <= 7);
  const lanthanides = elements.filter(e => e.category === 'lanthanide');
  const actinides = elements.filter(e => e.category === 'actinide');

  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border-2 border-white/20 shadow-2xl h-full overflow-y-auto custom-scrollbar">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="bg-yellow-400 text-black px-3 py-1 rounded-lg text-xs">01</span>
          Elements Library
        </h2>
        <div className="flex gap-2 flex-wrap max-w-[400px] justify-end">
          {['alkali', 'alkaline', 'transition', 'metalloid', 'nonmetal', 'halogen', 'noble', 'metal', 'lanthanide', 'actinide'].map(cat => (
            <div key={cat} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getCategoryColor(cat) }}></div>
              <span className="text-[8px] text-white/60 capitalize">{cat}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-18 gap-1 min-w-[800px]">
        {mainElements.map((element) => (
          <ElementCard key={element.symbol} element={element} />
        ))}
      </div>

      {(lanthanides.length > 0 || actinides.length > 0) && (
        <div className="mt-8 space-y-4 min-w-[800px]">
          {lanthanides.length > 0 && (
            <div className="flex items-center gap-4">
              <div className="w-24 text-[10px] font-bold text-white/40 uppercase tracking-widest">Lanthanides</div>
              <div className="flex gap-1">
                {lanthanides.map(el => (
                  <div key={el.symbol} className="w-10">
                    <ElementCard element={el} isSmall />
                  </div>
                ))}
              </div>
            </div>
          )}
          {actinides.length > 0 && (
            <div className="flex items-center gap-4">
              <div className="w-24 text-[10px] font-bold text-white/40 uppercase tracking-widest">Actinides</div>
              <div className="flex gap-1">
                {actinides.map(el => (
                  <div key={el.symbol} className="w-10">
                    <ElementCard element={el} isSmall />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      
      <div className="mt-6 space-y-2">
        <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">Science Tip</p>
        <p className="text-white/70 text-xs leading-relaxed italic">
          "Drag elements from the table above into the mixing lab to see what happens when they combine!"
        </p>
      </div>
    </div>
  );
};

function getCategoryColor(category: string) {
  const colors: Record<string, string> = {
    alkali: "#ef4444",
    alkaline: "#3b82f6",
    transition: "#4f46e5",
    metalloid: "#22c55e",
    nonmetal: "#eab308",
    halogen: "#10b981",
    noble: "#f97316",
    metal: "#94a3b8",
    lanthanide: "#a7f3d0",
    actinide: "#fbcfe8",
  };
  return colors[category] || "#94a3b8";
}
