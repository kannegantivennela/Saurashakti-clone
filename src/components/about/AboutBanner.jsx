import React from 'react';
import { Link } from 'react-router-dom'; 
import aboutBanner from '../../assets/images/about-banner.jpg';

const AboutBanner = () => {
  return (
    <div className="relative w-full h-[450px] overflow-hidden">
      <style>
        {`
          @keyframes scrollBg {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .scroll-bg {
            animation: scrollBg 30s linear infinite;
          }
        `}
      </style>

      {/* Background */}
      <div
        className="absolute top-0 left-0 w-[200%] h-full bg-repeat-x scroll-bg"
        style={{
          backgroundImage: `url(${aboutBanner})`,
          backgroundSize: 'cover'
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center items-start px-6 md:px-24">
        <h1 className="text-4xl md:text-5xl font-bold text-[#00215B] mb-2">About Us</h1>
        <div className="flex items-center gap-2 text-sm md:text-base font-medium text-gray-600">
          <Link to="/" className="hover:underline">HOME</Link>
          <span className="text-gray-500">{'>'}</span>
          <span className="text-[#77BC1F]">ABOUT US</span>
        </div>
      </div>
    </div>
  );
};

export default AboutBanner;
