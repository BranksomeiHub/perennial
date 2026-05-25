// src/components/Modal.jsx
import React from 'react';

const Modal = ({ url, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md"
      onClick={onClose} // Close on backdrop click
    >
      <div
        className="relative w-full max-w-7xl h-[85vh] bg-white rounded-lg shadow-2xl overflow-hidden p-3"
        onClick={(e) => e.stopPropagation()} // Prevent close on modal content click
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-red-600 text-white rounded font-mono text-sm shadow hover:bg-red-700 transition"
        >
          Close [X]
        </button>
        
        {url === '#' ? (
            <div className="flex items-center justify-center h-full text-center p-10">
                <p className="text-2xl font-serif text-gray-700">Digital Edition Pending</p>
                <p className="text-gray-400 mt-2 font-mono text-sm">Please check back soon for the digitized archive.</p>
            </div>
        ) : (
            <iframe
            src={`${url}/view`} // Ensure we add the /view parameter for Canva links
            className="w-full h-full"
            frameBorder="0"
            allowFullScreen="true"
            title="Publication Viewer"
            />
        )}
      </div>
    </div>
  );
};

export default Modal;