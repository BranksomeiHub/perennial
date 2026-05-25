import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#1E0A3C] text-white py-12 md:py-16 px-6 md:px-12 border-t border-white/10 w-full mt-auto shrink-0">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10">

        {/* Left Side: Logo */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col items-start gap-2">
            <img src={`${import.meta.env.BASE_URL}branksome-logo.png`} alt="Branksome Hall Logo" className="h-12 md:h-16 object-contain opacity-90" />

          </div>
        </div>

        {/* Right Side: Links & Contact */}
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 text-sm font-sans text-white/70">
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-white uppercase tracking-wider mb-1 text-xs">Contact</h4>
            <a href="mailto:perennial@branksome.on.ca" className="hover:text-white transition-colors">perennial@branksome.on.ca</a>
            <p>10 Elm Avenue, Toronto, ON</p>
          </div>

        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="max-w-[1400px] mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 font-sans gap-4">
        <p>&copy; {new Date().getFullYear()} Branksome Hall. All rights reserved.</p>

      </div>
    </footer>
  );
};

export default Footer;
