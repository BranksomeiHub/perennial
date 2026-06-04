// src/components/Bookshelf.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Book from './Book';

const base = import.meta.env.BASE_URL;

const booksData = [
  { id: 1, title: 'Unsettled Season - 2026', pdfUrl: `${base}pdfs/2026 Edition - Unsettled Season.pdf`, leaningAngle: 5, width: 55, height: 390, spineImage: `${base}images/2026 Spine Final.png`, coverImage: `${base}images/2026 Cover Final.png` },
  { id: 2, title: 'Secret Garden - 2025', pdfUrl: `${base}pdfs/2025 Edition - Secret Garden.pdf`, leaningAngle: 0, width: 60, height: 415, spineImage: `${base}images/2025 Spine Final.png`, coverImage: `${base}images/2025 Cover Final.png` },
  { id: 3, title: 'Accidental Renaissance - 2024', pdfUrl: `${base}pdfs/2024 Edition - Accidental Renaissance.pdf`, leaningAngle: 0, width: 65, height: 385, spineImage: `${base}images/2024 Spine Final.png`, coverImage: `${base}images/2024 Cover Final.png` },
  { id: 4, title: 'Celestial Bodies - 2023', pdfUrl: `${base}pdfs/2023 Edition - Celestial Bodies.pdf`, leaningAngle: 10, width: 65, height: 405, spineImage: `${base}images/2023 Spine Final.png`, coverImage: `${base}images/2023 Cover Final.png` },
  
  // Reverted placeholders updated to "Coming Soon"
  { id: 5, title: 'Coming Soon', pdfUrl: null, leaningAngle: 0, width: 65, height: 420, spineColor: 'bg-book-yellow', coverImage: '' },
  { id: 6, title: 'Coming Soon', pdfUrl: null, leaningAngle: 5, width: 65, height: 380, spineColor: 'bg-book-grey', coverImage: '' },
  { id: 7, title: 'Coming Soon', pdfUrl: null, leaningAngle: -10, width: 65, height: 410, spineColor: 'bg-book-pink', coverImage: '' },
  { id: 8, title: 'Coming Soon', pdfUrl: null, leaningAngle: -5, width: 55, height: 395, spineColor: 'bg-book-green', coverImage: '' },
];

const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({ width: window.innerWidth });
    }
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
};

const Bookshelf = ({ onSelectBook }) => {
  const [expandedId, setExpandedId] = useState(null);
  const { width } = useWindowSize();

  // Reverted to original scaling
  let scale = 1;
  if (width < 640) scale = 0.65;
  else if (width < 768) scale = 0.75;

  return (
    <div className="flex flex-col items-center md:items-end w-full max-w-full">
      {/* Reverted alignment to match the original right-aligned look */}
      <div className="w-full max-w-[100vw] overflow-x-auto no-scrollbar pb-8 flex md:justify-end">
        <motion.div
          layout
          className="flex gap-[4px] md:gap-[2px] items-end px-4 md:px-0 origin-bottom transition-all duration-500 w-max"
          onClick={() => setExpandedId(null)}
        >
          {booksData.map((book) => (
            <Book
              key={book.id}
              data={book}
              scale={scale}
              isExpanded={expandedId === book.id}
              onExpand={() => setExpandedId(prev => prev === book.id ? null : book.id)}
              onSelectBook={onSelectBook}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Bookshelf;