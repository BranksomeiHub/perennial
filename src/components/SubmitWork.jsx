// src/components/SubmitWork.jsx
import React from 'react';

const SubmitWork = () => {
  return (
    <section className="mt-40 w-full flex flex-col md:flex-row items-center gap-12 mb-32">
      {/* Left Edge Shape */}
      <div className="bg-[#1E0A3C] text-white py-32 px-10 md:pl-[15%] md:pr-16 w-full md:w-[45%] md:rounded-r-full flex items-center shrink-0">
        <h2 className="text-4xl md:text-5xl lg:text-[56px] font-serif font-bold leading-[1.1]">
          Interested in<br />
          Submitting<br />
          Your Work?
        </h2>
      </div>

      {/* Right Side Text */}
      <div className="w-full md:w-[55%] px-10 md:pl-8 md:pr-20">
        <p className="text-xl md:text-[28px] font-serif text-[#1E0A3C] leading-snug">
          Submission guidelines and forms can be found <br className="hidden md:block" />
          in the most recent email communications from <br className="hidden md:block" />
          the Perennial team.
        </p>
      </div>
    </section>
  );
};

export default SubmitWork;