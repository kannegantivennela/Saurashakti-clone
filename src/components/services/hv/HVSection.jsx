import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import headhv from "../../../assets/images/headhv.jpg";
import hv3 from "../../../assets/images/hv3.jpg";
import imghv2 from "../../../assets/images/imghv2.jpg";

const HVSection = () => {
  return (
    <section className="w-full bg-white">
      
      <div className="relative w-full h-[120px] md:h-[160px] overflow-hidden">
        <img
          src={headhv}
          alt="Design of Electrical Transmission System"
          className="w-full h-full object-cover object-[center_15%]"
        />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <h2 className="text-white text-lg md:text-2xl font-bold text-center leading-snug">
            Design of Electrical Transmission System
          </h2>
        </div>
      </div>

      {/* Content Below - left aligned */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        
        <p className="text-gray-700 text-lg leading-relaxed mb-2 md:whitespace-nowrap text-left">
          The transmission system is the main artery of an electrical network.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mb-6 md:whitespace-nowrap text-left">
          We provide services for:
        </p>

        {/* Services List */}
        <ul className="space-y-4 max-w-2xl mb-8 text-left">
          <li className="flex items-start">
            <FaCheckCircle className="text-green-600 mt-1 mr-3 flex-shrink-0" />
            <span>Overhead and underground transmission engineering</span>
          </li>
          <li className="flex items-start">
            <FaCheckCircle className="text-green-600 mt-1 mr-3 flex-shrink-0" />
            <span>Preliminary engineering and technical studies</span>
          </li>
          <li className="flex items-start">
            <FaCheckCircle className="text-green-600 mt-1 mr-3 flex-shrink-0" />
            <span>Interconnection engineering, design and utility coordination</span>
          </li>
          <li className="flex items-start">
            <FaCheckCircle className="text-green-600 mt-1 mr-3 flex-shrink-0" />
            <span>Analysis of technical feasibility and constructability</span>
          </li>
          <li className="flex items-start">
            <FaCheckCircle className="text-green-600 mt-1 mr-3 flex-shrink-0" />
            <span>Site/route investigation and evaluation</span>
          </li>
          <li className="flex items-start">
            <FaCheckCircle className="text-green-600 mt-1 mr-3 flex-shrink-0" />
            <span>Root cause failure analysis</span>
          </li>
        </ul>

        {/* Images Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={hv3}
              alt="HV Project 1"
              className="w-full h-[300px] object-cover object-top"
            />
          </div>
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={imghv2}
              alt="HV Project 2"
              className="w-full h-[300px] object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HVSection;
