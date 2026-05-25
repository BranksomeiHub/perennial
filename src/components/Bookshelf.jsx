// src/components/Bookshelf.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Book from './Book';

const base = import.meta.env.BASE_URL;

const booksData = [
  // Scaled up dimensions: Widths increased by ~20px, Heights increased by ~100px
  { id: 1, title: 'Unsettled Season - 2026', pdfUrl: `${base}pdfs/Spring 2026.pdf`, leaningAngle: 5, width: 55, height: 390, spineColor: 'bg-book-pink', coverImage: 'https://mbird.com/wp-content/uploads/2022/10/Issue-21-Cover-768x1109.jpeg' },
  { id: 2, title: 'Placeholder', pdfUrl: `${base}pdfs/issue-20.pdf`, leaningAngle: 0, width: 60, height: 415, spineColor: 'bg-book-green', coverImage: 'https://i.pinimg.com/1200x/6b/ee/4c/6bee4c29546cd0684a42c34d44969343.jpg' },
  { id: 3, title: 'Placeholder', pdfUrl: `${base}pdfs/issue-19.pdf`, leaningAngle: 0, width: 65, height: 385, spineColor: 'bg-book-grey', coverImage: 'https://i.pinimg.com/736x/01/80/2a/01802a72f16c6abc560b079f24a8ed81.jpg' },
  { id: 4, title: 'Placeholder', pdfUrl: `${base}pdfs/issue-18.pdf`, leaningAngle: 10, width: 65, height: 405, spineColor: 'bg-book-blue', coverImage: 'https://i.pinimg.com/736x/47/51/ba/4751bae367ef684389736fe1c72ce4e2.jpg' },
  { id: 5, title: 'Placeholder', pdfUrl: `${base}pdfs/issue-17.pdf`, leaningAngle: 0, width: 65, height: 420, spineColor: 'bg-book-yellow', coverImage: 'https://the-comics-journal.sfo3.digitaloceanspaces.com/wp-content/uploads/2013/09/IMG_0315_zpsb5b3fb7d.jpg' },
  { id: 6, title: 'Placeholder', pdfUrl: `${base}pdfs/issue-16.pdf`, leaningAngle: 5, width: 65, height: 380, spineColor: 'bg-book-grey', coverImage: 'https://i.pinimg.com/736x/ae/b2/66/aeb266b570e332f34b5bfd1da83726fa.jpg' },
  { id: 7, title: 'Placeholder', pdfUrl: `${base}pdfs/issue-15.pdf`, leaningAngle: -10, width: 65, height: 410, spineColor: 'bg-book-pink', coverImage: 'https://i.pinimg.com/1200x/f3/25/4f/f3254f3ffd326e8c4a3f6af7773d0134.jpg' },
  { id: 8, title: 'Placeholder', pdfUrl: `${base}pdfs/issue-14.pdf`, leaningAngle: -5, width: 55, height: 395, spineColor: 'bg-book-green', coverImage: 'https://i.pinimg.com/1200x/35/c3/da/35c3da6fd336e339cfd8de8c4840d5c6.jpg' },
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

  let scale = 1;
  if (width < 640) scale = 0.65;
  else if (width < 768) scale = 0.75;

  return (
    <div className="flex flex-col items-center md:items-end w-full max-w-full">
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