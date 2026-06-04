// src/components/Book.jsx
import React from 'react';
import { motion } from 'framer-motion';

const Book = ({ data, isExpanded, onExpand, onSelectBook, scale = 1 }) => {
  const currentAngle = isExpanded ? 0 : data.leaningAngle;
  const isComingSoon = data.title === 'Coming Soon';
  
  const leanOffsetInPixels = Math.abs(Math.sin(currentAngle * (Math.PI / 180)) * (data.height * scale));
  const calculatedMarginLeft = currentAngle < 0 ? leanOffsetInPixels * 0.95 : 0;
  const calculatedMarginRight = currentAngle > 0 ? leanOffsetInPixels * 0.95 : 0;

  const currentWidth = isExpanded ? 350 * scale : data.width * scale;
  const currentHeight = data.height * scale;

  // 1. Dynamic border: Crisp white outline for unexpanded Coming Soon books
  const borderStyle = isComingSoon && !isExpanded 
    ? 'border-2 border-white/80' 
    : 'border border-black/5';

  // 2. Dynamic background/shadow: Completely transparent and shadowless when closed
  const appearanceStyle = isExpanded 
    ? 'shadow-2xl z-50 bg-white' 
    : (isComingSoon ? 'shadow-none z-10 bg-transparent' : 'shadow-md z-10');

  return (
    <motion.div
      layout="position"
      animate={{
        width: currentWidth,
        height: currentHeight,
        rotate: currentAngle,
        marginLeft: isExpanded ? 24 * scale : calculatedMarginLeft,
        marginRight: isExpanded ? 24 * scale : calculatedMarginRight,
      }}
      transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
      className={`relative flex-shrink-0 origin-bottom overflow-hidden rounded-sm cursor-pointer ${borderStyle} ${appearanceStyle}`}
    >
      <div className="absolute top-0 left-0 h-full flex" style={{ width: 350 * scale }}>
        
        {/* Spine Zone */}
        <div 
          className={`h-full relative flex-shrink-0 group flex items-center justify-center ${
            isComingSoon 
              ? 'bg-transparent' 
              : (!data.spineImage ? data.spineColor : 'bg-transparent')
          } ${isExpanded ? 'border-r border-black/10' : ''}`}
          style={{ 
            width: data.width * scale,
            ...(data.spineImage && {
              backgroundImage: `url('${data.spineImage}')`,
              backgroundSize: '100% 100%',
              backgroundPosition: 'center',
            })
          }} 
          onClick={(e) => { e.stopPropagation(); onExpand(); }}
        >
          <span 
            className="font-serif font-bold text-white tracking-widest uppercase whitespace-nowrap transition-transform duration-300 group-hover:scale-105 z-10"
            style={{ 
              writingMode: 'vertical-rl',
              fontSize: `${16 * scale}px`,
              // Only apply the dark drop shadow to actual issues, keep Coming Soon text clean
              textShadow: isComingSoon ? 'none' : '0px 2px 6px rgba(0,0,0,0.75)' 
            }}
          >
            {data.title}
          </span>
        </div>

        {/* Cover Zone */}
        <div 
            className={`flex-grow h-full relative transition-opacity duration-300 overflow-hidden ${isExpanded ? 'opacity-100' : 'opacity-0'}`}
            style={{
              backgroundImage: `url('${data.coverImage}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            onClick={(e) => { 
              e.stopPropagation(); 
              if (isExpanded) {
                if (!isComingSoon) {
                  onSelectBook(data); 
                }
              }
            }}
        >
          {/* Renders the dark overlay when a "Coming Soon" book expands */}
          {isComingSoon && isExpanded && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span 
                className="text-white font-serif font-bold tracking-widest uppercase border-2 border-white px-6 py-3"
                style={{ fontSize: `${20 * scale}px` }}
              >
                Coming Soon
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Book;