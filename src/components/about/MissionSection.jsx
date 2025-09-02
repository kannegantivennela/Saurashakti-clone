import React from 'react';
import { NavLink } from 'react-router-dom';
import hv from '../../assets/images/hv-bg.jpg';
import pv from '../../assets/images/whychooseus.jpg';
import audit from '../../assets/images/audit-bg.jpg';
import slogan from '../../assets/images/slogan.jpg';
import '../../App.css'; 

const MissionSection = () => {
  return (
    <div className="bg-[#EAF8E5] py-10 px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      {/* Left Image Cluster */}
      <div className="relative w-full max-w-[500px] mx-auto grid grid-cols-2 grid-rows-2 gap-4">
        <img src={hv} alt="HV" className="w-full h-full object-cover row-span-2 rounded-md" />
        <img src={pv} alt="PV" className="w-full h-full object-cover rounded-md" />
        <img src={audit} alt="Audit" className="w-full h-full object-cover rounded-md" />

        {/* Center Rotating Logo with White Circle Background */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow-md">
          <img
            src={slogan}
            alt="Slogan"
            className="w-[100px] md:w-[130px] rounded-full animate-spin-slow"
          />
        </div>
      </div>

      {/* Right Content */}
      <div className="text-left">
        {/* Green Line and Animated Diamond */}
        <div className="flex items-center gap-2 mb-2 relative overflow-hidden h-4">
          <div className="relative w-24 h-[2px] bg-[#77BC1F]">
            <div className="absolute w-3 h-3 bg-[#77BC1F] rotate-45 top-1/2 -translate-y-1/2 animate-slide-pingpong"></div>
          </div>
          <p className="text-[#77BC1F] font-semibold text-sm tracking-wide">OUR MISSION</p>
        </div>

        {/* Title and Description */}
        <h2 className="text-[#00215B] font-bold text-2xl md:text-3xl mb-4 leading-snug">
          Creating the Future with Substance.
        </h2>
        <p className="text-gray-700 mb-3">
          We believe that a truly sustainable future for the coming generations is only possible when energy
          comes entirely from renewable sources. That’s the vision we are committed to–and everything we do is focused on making it a reality.
        </p>
        <p className="text-gray-700 mb-3">
          As active advocates of this green revolution, we are driving the transition to a <span className="font-semibold">fully renewable energy system</span> by delivering solutions and projects that make clean electricity affordable and accessible for all.
        </p>
        <p className="text-gray-700 mb-3">
          We are helping build a future where green energy isn’t an option–it’s the norm. For everyone, everywhere, at all times.
        </p>
        <p className="text-gray-700 mb-6">
          We are paving the way to a world where green energy is a given. To everyone, at any time and everywhere.
        </p>

        {/* UPDATED BUTTON ONLY */}
        <NavLink
          to="/services"
          className="relative group overflow-hidden bg-[#00215B] text-white px-6 py-2 rounded-full transition-all duration-[1000ms] font-medium inline-block text-center"
        >
          <span className="absolute top-0 left-0 w-full h-1/2 bg-[#77BC1F] transform scale-y-0 origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
          <span className="absolute bottom-0 left-0 w-full h-1/2 bg-[#77BC1F] transform scale-y-0 origin-top transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
          <span className="relative z-10">Know More</span>
        </NavLink>
      </div>
    </div>
  );
};

export default MissionSection;
