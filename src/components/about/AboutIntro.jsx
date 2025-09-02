import React, { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import pvImage from '../../assets/images/pv-bg.jpg';
import twoPerson from '../../assets/images/2person.jpg';

const AboutIntro = () => {
  const imageSectionRef = useRef(null);
  const diamondRef = useRef(null);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [offset, setOffset] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      if (!imageSectionRef.current) return;
      const rect = imageSectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const ratio = 1 - Math.min(Math.max(rect.top / windowHeight, 0), 1);
      setScrollRatio(ratio);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const maxOffset = 40 - 12;
    const interval = setInterval(() => {
      setOffset((prev) => {
        let next = prev + direction * 1;
        if (next >= maxOffset) {
          setDirection(-1);
          next = maxOffset;
        } else if (next <= 0) {
          setDirection(1);
          next = 0;
        }
        return next;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [direction]);

  const leftWidth = 65 - scrollRatio * 30;
  const rightWidth = 35 + scrollRatio * 30;

  return (
    <div className="px-6 md:px-24 py-16 bg-white">
      {/* Top section */}
      <div className="flex flex-col md:flex-row md:items-start gap-12">
        {/* Left */}
        <div className="md:w-1/2 space-y-4">
          {/* Green line with moving diamond */}
          <div className="flex items-center mb-2">
            <div className="relative flex items-center">
              <div className="w-10 h-[2px] bg-[#77BC1F] relative overflow-visible">
                <div
                  ref={diamondRef}
                  className="w-3 h-3 bg-[#77BC1F] absolute top-[-4px] rounded-sm shadow-md border border-green-700 z-10"
                  style={{ transform: `translateX(${offset}px) rotate(45deg)` }}
                />
              </div>
            </div>
            <p className="ml-2 text-[#77BC1F] font-semibold text-sm tracking-widest uppercase">
              About Saurashakti Energies
            </p>
          </div>

          <h2 className="text-[#00215B] text-2xl md:text-3xl font-bold leading-snug">
            Empowering progress through innovative energy solutions for a sustainable future.
          </h2>
        </div>

        {/* Right */}
        <div className="md:w-1/2 space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Saurashakti Energies Pvt Ltd (SEPL) is a future-focused power and energy solutions company,
            dedicated to building a cleaner, smarter, and more energy-efficient India. Founded on the
            principles of <strong>quality, commitment, and innovation</strong>, SEPL delivers end-to-end
            solutions across <strong>HV, EHV and (T&amp;D), PV Energy and Energy Audit</strong>.
          </p>
          <p className="text-gray-700">
            We serve a wide spectrum of clients — from <strong>industries and large-scale businesses</strong> to
            <strong> government bodies</strong> — helping them meet their energy needs with precision,
            reliability, and sustainability.
          </p>

          {/* UPDATED BUTTON ONLY */}
          <NavLink
            to="/contact"
            className="relative group overflow-hidden bg-[#00215B] text-white font-semibold px-6 py-2 rounded-full transition-all duration-[1000ms] inline-block"
          >
            <span className="absolute top-0 left-0 w-full h-1/2 bg-[#77BC1F] transform scale-y-0 origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
            <span className="absolute bottom-0 left-0 w-full h-1/2 bg-[#77BC1F] transform scale-y-0 origin-top transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
            <span className="relative z-10">Request an Audit</span>
          </NavLink>
        </div>
      </div>

      {/* Scroll-resizing images */}
      <div
        ref={imageSectionRef}
        className="mt-16 flex gap-6 transition-all duration-700 ease-in-out"
      >
        <img
          src={pvImage}
          alt="Solar Panels"
          className="rounded-xl object-cover h-[300px] transition-all duration-700 ease-in-out"
          style={{ width: `${leftWidth}%` }}
        />
        <img
          src={twoPerson}
          alt="Engineers"
          className="rounded-xl object-cover h-[300px] transition-all duration-700 ease-in-out"
          style={{ width: `${rightWidth}%` }}
        />
      </div>
    </div>
  );
};

export default AboutIntro;
