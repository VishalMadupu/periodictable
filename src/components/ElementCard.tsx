import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { motion } from 'motion/react';
import { Element } from '../data/elements';

interface ElementCardProps {
  element: Element;
  isSmall?: boolean;
}

export const ElementCard: React.FC<ElementCardProps> = ({ element, isSmall = false }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: element.symbol,
    data: element,
  });

  const style: React.CSSProperties = {
    ...(transform ? {
      transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      zIndex: 100,
    } : {}),
    gridColumn: element.group,
    gridRow: element.period,
  };

  const categoryColors: Record<string, string> = {
    alkali: "bg-red-500",
    alkaline: "bg-blue-500",
    transition: "bg-indigo-600",
    metalloid: "bg-green-500",
    nonmetal: "bg-yellow-500",
    noble: "bg-orange-500",
    halogen: "bg-emerald-500",
    metal: "bg-slate-500",
    lanthanide: "bg-emerald-200",
    actinide: "bg-pink-200",
  };

  const bgColor = categoryColors[element.category] || element.color;

  const displayImageUrl = element.imageUrl?.includes('picsum.photos') || !element.imageUrl
    ? `https://loremflickr.com/200/200/chemistry,${encodeURIComponent(element.name)}`
    : element.imageUrl;

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        ${bgColor} 
        ${isSmall ? 'w-10 h-10 text-[10px]' : 'w-full aspect-square'} 
        rounded-lg shadow-lg flex flex-col items-center justify-center 
        cursor-grab active:cursor-grabbing border-2 border-white/20
        transition-colors relative overflow-hidden group
        ${isDragging ? 'opacity-50' : 'opacity-100'}
      `}
    >
      <span className="text-[8px] absolute top-0.5 left-1 opacity-70 font-bold">
        {element.number}
      </span>
      <span className={`font-bold text-white ${isSmall ? 'text-xs' : 'text-lg md:text-xl'}`}>
        {element.symbol}
      </span>
      {!isSmall && (
        <span className="text-[7px] text-white/80 font-medium uppercase tracking-tighter truncate w-full px-1 text-center">
          {element.name}
        </span>
      )}
      
      {/* Tooltip-like info on hover (only if not dragging) */}
      {!isDragging && !isSmall && (
        <div className="absolute inset-0 bg-black/95 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2 text-center z-50">
          <img 
            src={displayImageUrl} 
            alt={element.name} 
            className="w-12 h-12 rounded-full mb-2 object-cover border border-white/20"
            referrerPolicy="no-referrer"
          />
          <p className="text-[8px] text-white leading-tight font-medium line-clamp-3">{element.fact}</p>
        </div>
      )}
    </motion.div>
  );
};
