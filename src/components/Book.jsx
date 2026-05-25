import React from 'react';
import { motion } from 'framer-motion';

const Book = ({ data, isExpanded, onExpand, onSelectBook, scale = 1 }) => {
  const currentAngle = isExpanded ? 0 : data.leaningAngle;
  
  // Adjusted offset math for the larger 400px+ heights, factored by scale
  const leanOffsetInPixels = Math.abs(Math.sin(currentAngle * (Math.PI / 180)) * (data.height * scale));
  const calculatedMarginLeft = currentAngle < 0 ? leanOffsetInPixels * 0.95 : 0;
  const calculatedMarginRight = currentAngle > 0 ? leanOffsetInPixels * 0.95 : 0;

  const currentWidth = isExpanded ? 350 * scale : data.width * scale;
  const currentHeight = data.height * scale;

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
      className={`relative flex-shrink-0 origin-bottom overflow-hidden rounded-sm cursor-pointer border border-black/5 ${isExpanded ? 'shadow-2xl z-50 bg-white' : 'shadow-md z-10'}`}
    >
      <div className="absolute top-0 left-0 h-full flex" style={{ width: 350 * scale }}>
        {/* Spine Zone */}
        <div 
          className={`h-full relative flex-shrink-0 border-r border-black/10 group flex items-center justify-center ${data.spineColor}`}
          style={{ width: data.width * scale }} 
          onClick={(e) => { e.stopPropagation(); onExpand(); }}
        >
          <span 
            className="font-serif font-bold text-white tracking-widest uppercase whitespace-nowrap opacity-90 transition-transform duration-300 group-hover:scale-105"
            style={{ 
              writingMode: 'vertical-rl',
              fontSize: `${16 * scale}px`
            }}
          >
            {data.title}
          </span>
        </div>

        {/* Cover Zone */}
        <div 
            className={`flex-grow h-full relative transition-opacity duration-300 overflow-hidden ${isExpanded ? 'opacity-100' : 'opacity-0'}`}
            style={{
              backgroundImage: `url(${data.coverImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            onClick={(e) => { e.stopPropagation(); if (isExpanded) onSelectBook(data); }}
        />
      </div>
    </motion.div>
  );
};

export default Book;