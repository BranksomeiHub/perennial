// src/components/AboutUs.jsx
import React from 'react';

const AboutUs = () => {
  return (
    <section className="max-w-[1400px] mx-auto mt-32 px-8 md:px-12 flex flex-col md:flex-row justify-between items-start gap-12">
      <h2 className="text-5xl md:text-[80px] font-serif font-bold text-[#1E0A3C] shrink-0 leading-none">
        About Us
      </h2>

      <div className="w-full md:w-auto text-right">
        <p className="text-3xl md:text-[56px] lg:text-[64px] font-serif text-[#1E0A3C] leading-[1.1]">
          The Perennial is <br className="hidden md:block" />
          Branksome Hall’s <br className="hidden md:block" />
          student-led magazine that <br className="hidden md:block" />
          celebrates creativity in all <br className="hidden md:block" />
          its forms. Through <br className="hidden md:block" />
          writing, art, and <br className="hidden md:block" />
          photography, we give <br className="hidden md:block" />
          students a space to be <br className="hidden md:block" />
          seen, read, and <br className="hidden md:block" />
          remembered.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;