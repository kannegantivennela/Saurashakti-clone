import React from 'react';
import { Link } from 'react-router-dom';
import contactBanner from '../../../assets/images/contact-banner.jpg';

const EnergyAuditBanner = () => {
  return (
    <div className="w-full h-[400px] overflow-hidden relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-[left_8%] scale-110 transform transition-transform duration-700 ease-out"
        style={{ backgroundImage: `url(${contactBanner})` }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#002a5c]/95 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto h-full flex items-center px-4">
        <div className="text-white">
          <h1 className="text-4xl font-bold mb-2">Energy Audit</h1>
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="hover:text-green-500 transition">HOME</Link>
            <span className="text-green-500">&gt;</span>
            <Link to="/services" className="hover:text-green-500 transition">SERVICES</Link>
            <span className="text-green-500">&gt;</span>
            <span className="text-green-500">Energy Audit</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnergyAuditBanner;
