// src/components/Header.jsx
import React from 'react';

const Header = () => {
  return (
    <header className="pt-20 pb-4 text-center">
      <h1 className="text-6xl font-serif text-white tracking-tighter">
        The Perennial Archive
      </h1>
      <p className="text-gray-400 mt-4 font-mono text-[10px] uppercase tracking-[0.3em]">
        Student Publication Archive • Established 2026
      </p>
    </header>
  );
};

export default Header;