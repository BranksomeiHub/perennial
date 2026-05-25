// src/App.jsx
import React, { useState } from 'react';
import Bookshelf from './components/Bookshelf';
import AboutUs from './components/AboutUs';
import SubmitWork from './components/SubmitWork';
import { pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

import { Document, Page } from 'react-pdf';

const Modal = ({ isOpen, onClose, book }) => {
  const [numPages, setNumPages] = React.useState(null);
  const [pageNumber, setPageNumber] = React.useState(1);
  const [containerHeight, setContainerHeight] = React.useState(800);
  const [containerWidth, setContainerWidth] = React.useState(800);
  const [isTwoPageSpread, setIsTwoPageSpread] = React.useState(false);
  const [touchStartX, setTouchStartX] = React.useState(null);
  const contentRef = React.useRef(null);

  React.useEffect(() => {
    const handleResize = () => {
      if (contentRef.current) {
        setContainerHeight(contentRef.current.clientHeight - 64);
        setContainerWidth(contentRef.current.clientWidth - 32);
      }
      setIsTwoPageSpread(window.innerWidth >= 1024);
    };

    if (isOpen) {
      window.addEventListener('resize', handleResize);
      setTimeout(handleResize, 50);
    }

    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  const handleNext = React.useCallback(() => {
    setPageNumber(prev => {
      if (isTwoPageSpread) {
        const snapPage = prev % 2 === 0 ? prev : prev - 1;
        if (prev === 1) return 2;
        return Math.min(numPages || 1, snapPage + 2);
      } else {
        return Math.min(numPages || 1, prev + 1);
      }
    });
  }, [isTwoPageSpread, numPages]);

  const handlePrev = React.useCallback(() => {
    setPageNumber(prev => {
      if (isTwoPageSpread) {
        const snapPage = prev % 2 === 0 ? prev : prev - 1;
        if (prev <= 3) return 1;
        return Math.max(1, snapPage - 2);
      } else {
        return Math.max(1, prev - 1);
      }
    });
  }, [isTwoPageSpread]);

  // Keyboard Navigation
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleNext, handlePrev, onClose]);

  // Swipe Navigation
  const handleTouchStart = (e) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 50) handleNext();
    else if (diff < -50) handlePrev();
    setTouchStartX(null);
  };

  if (!isOpen || !book) return null;

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  const pagesToDisplay = () => {
    if (!isTwoPageSpread) return [pageNumber];
    if (pageNumber === 1) return [null, 1];

    const leftPage = pageNumber % 2 === 0 ? pageNumber : pageNumber - 1;
    const rightPage = leftPage + 1 <= numPages ? leftPage + 1 : null;
    return [leftPage, rightPage];
  };

  const displayedPages = pagesToDisplay();
  const maxDisplayedPage = Math.max(...displayedPages.filter(Boolean));
  const progressPercent = numPages ? (maxDisplayedPage / numPages) * 100 : 0;

  // Calculate rendering size
  // On mobile (single page), width is often the bottleneck, so we provide width constraints.
  // On desktop (two page), height is usually the bottleneck.
  const pageProps = isTwoPageSpread
    ? { height: containerHeight }
    : { width: Math.min(containerWidth, containerHeight * 0.75) }; // Fallback ratio check

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 md:p-8" onClick={onClose}>
      <div className="bg-white rounded-sm w-full h-full max-w-[1600px] flex flex-col overflow-hidden shadow-2xl relative" onClick={e => e.stopPropagation()}>

        {/* Header - Minimal Black & White */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200 text-black shrink-0 relative z-10 bg-white">
          <h2 className="text-xl md:text-2xl font-serif font-bold">{book.title || `Archive Issue ${book.id}`}</h2>
          <div className="flex items-center gap-2 md:gap-4">
            {numPages && (
              <div className="flex items-center gap-2 font-mono text-xs md:text-sm px-2 md:px-3 py-1.5 rounded-sm border border-gray-200 bg-gray-50">
                <button
                  disabled={pageNumber <= 1}
                  onClick={handlePrev}
                  className="disabled:opacity-30 hover:text-gray-500 transition-colors uppercase tracking-wider px-2"
                >
                  Prev
                </button>
                <span className="px-2 border-l border-r border-gray-300">
                  {maxDisplayedPage} / {numPages}
                </span>
                <button
                  disabled={maxDisplayedPage >= numPages}
                  onClick={handleNext}
                  className="disabled:opacity-30 hover:text-gray-500 transition-colors uppercase tracking-wider px-2"
                >
                  Next
                </button>
              </div>
            )}
            <button onClick={onClose} className="px-4 py-1.5 bg-black text-white hover:bg-gray-800 transition-colors rounded-sm text-sm font-bold tracking-wide uppercase">
              Close
            </button>
          </div>
        </div>

        {/* Progress Bar - Minimal Black */}
        {numPages && (
          <div className="w-full h-1 bg-gray-200 shrink-0 relative z-10">
            <div
              className="h-full bg-black transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}

        {/* Content */}
        <div
          ref={contentRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex-grow w-full bg-gray-100 overflow-hidden relative flex justify-center items-center select-none"
        >
          {book.pdfUrl ? (
            <Document
              file={book.pdfUrl}
              onLoadSuccess={onDocumentLoadSuccess}
              loading={<div className="text-gray-500 font-serif text-xl animate-pulse">Loading archive...</div>}
              className="flex justify-center items-center w-full h-full"
            >
              {numPages && (
                <>
                  {/* Left Overlay Button - Persistent */}
                  <button
                    onClick={handlePrev}
                    disabled={pageNumber <= 1}
                    className="absolute left-0 top-0 bottom-0 w-16 md:w-32 flex items-center justify-start pl-2 md:pl-8 z-20 disabled:opacity-0 outline-none"
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/90 shadow-md text-black flex items-center justify-center transition-transform hover:scale-110">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                    </div>
                  </button>

                  {/* PDF Pages Container */}
                  <div className="flex justify-center items-center drop-shadow-xl w-full max-w-full h-full">
                    {displayedPages.map((pageNum, index) => (
                      <div key={index} className={`flex ${isTwoPageSpread ? (index === 0 ? 'justify-end' : 'justify-start') : 'justify-center'} w-full md:w-1/2 h-full items-center`}>
                        {pageNum !== null && (
                          <Page
                            pageNumber={pageNum}
                            renderTextLayer={false}
                            renderAnnotationLayer={false}
                            {...pageProps}
                            className={`bg-white shrink-0 ${isTwoPageSpread && index === 0 ? 'border-r border-gray-300' : ''}`}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Right Overlay Button - Persistent */}
                  <button
                    onClick={handleNext}
                    disabled={maxDisplayedPage >= numPages}
                    className="absolute right-0 top-0 bottom-0 w-16 md:w-32 flex items-center justify-end pr-2 md:pr-8 z-20 disabled:opacity-0 outline-none"
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/90 shadow-md text-black flex items-center justify-center transition-transform hover:scale-110">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                    </div>
                  </button>
                </>
              )}
            </Document>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 text-center">
              <p className="text-xl font-serif mb-2">No PDF available for this issue yet.</p>
              <p className="text-sm">Please add the file to the <code className="bg-gray-200 px-1 py-0.5 rounded text-black">public/pdfs</code> folder and update the code.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import Footer from './components/Footer';

function App() {
  const [selectedBook, setSelectedBook] = useState(null);

  return (
    <div className="min-h-screen font-sans bg-white flex flex-col">
      {/* Top Header Navigation */}
      <div className="bg-[#1E0A3C] w-full px-6 md:px-12 py-6 flex items-center justify-between z-50 relative border-white/5">
        <div className="max-w-[1400px] mx-auto w-full flex items-center justify-between">
          <div className="flex items-center">
            <img src={`${import.meta.env.BASE_URL}branksome-logo.png`} alt="Branksome Hall Logo" className="h-10 md:h-12 object-contain" />
          </div>

        </div>
      </div>

      {/* Top Section */}
      <div className="bg-[#1E0A3C] pt-8 md:pt-16 pb-20 md:pb-32 text-white overflow-hidden shrink-0">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">

          {/* Large Editorial Title */}
          <h1 className="text-6xl md:text-[120px] font-serif font-bold leading-[0.9] max-w-4xl">
            The Perennial Archive
          </h1>

          {/* Bookshelf Container */}
          <div className="flex flex-col items-center md:items-end mt-16 md:mt-24 w-full">
            {/* Guiding Text */}
            <p className="font-mono text-xs md:text-sm tracking-widest uppercase text-white/60 mb-6 md:pr-10 text-center md:text-right w-full">
              Click on the spines to view the archive
            </p>

            <Bookshelf onSelectBook={(book) => setSelectedBook(book)} />
          </div>

        </div>
      </div>

      <main className="pb-12 shrink-0">
        <AboutUs />
        <SubmitWork />
      </main>

      <Footer />

      {/* RESTORED MODAL COMPONENT */}
      <Modal
        isOpen={!!selectedBook}
        onClose={() => setSelectedBook(null)}
        book={selectedBook}
      />
    </div>
  );
}

export default App;