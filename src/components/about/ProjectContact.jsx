import React from 'react';
import solarman from '../../assets/images/solarman.jpg';
import whoWeAre from '../../assets/images/who-we-are.jpg';

const ProjectContact = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-[#ebfbee] via-white to-[#ebfbee]">
      {/* Animated Line with Moving Diamond */}
      <div className="flex justify-center items-center mb-4">
        <div className="relative w-[80px] h-[2px] bg-green-500">
          <div className="absolute w-3 h-3 bg-green-500 rotate-45 animate-diamond-center" />
        </div>
        <p className="text-[#003049] text-xs font-semibold tracking-widest ml-3">
          SEND US EMAIL
        </p>
      </div>

      {/* Heading */}
      <h2 className="text-[#003049] text-3xl font-bold text-center mb-10">
        Let’s discuss a project
      </h2>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-8 items-center">
        {/* Images */}
        <div className="flex gap-4">
          <img
            src={solarman}
            alt="Solarman"
            className="w-[180px] h-[280px] object-cover rounded shadow"
          />
          <img
            src={whoWeAre}
            alt="Who We Are"
            className="w-[180px] h-[280px] object-cover rounded shadow"
          />
        </div>

        {/* Form */}
        <form className="flex-1 grid grid-cols-2 gap-4 bg-white p-6 rounded shadow w-full">
          <input type="text" placeholder="Your Name" className="p-2 border rounded text-sm" />
          <input type="text" placeholder="Company Name" className="p-2 border rounded text-sm" />
          <input type="email" placeholder="Email Address" className="p-2 border rounded text-sm" />
          <input type="text" placeholder="Phone Number" className="p-2 border rounded text-sm" />
          <select className="col-span-2 p-2 border rounded text-sm">
            <option>Choose Service</option>
            <option>Solar Solutions</option>
            <option>Consulting</option>
          </select>
          <textarea
            rows="4"
            placeholder="Text Here..."
            className="col-span-2 p-2 border rounded text-sm"
          ></textarea>
          <button
            type="submit"
            className="col-span-2 w-[150px] mx-auto bg-[#6DBF58] hover:bg-[#003049] text-white font-semibold py-2 rounded"
          >
            Send Us Mail
          </button>
        </form>
      </div>

      {/* Styles */}
      <style jsx>{`
        @keyframes moveDiamond {
          0% {
            left: 0;
          }
          50% {
            left: calc(100% - 12px);
          }
          100% {
            left: 0;
          }
        }

        .animate-diamond-center {
          position: absolute;
          top: 50%;
          left: 0;
          transform: translate(-50%, -50%) rotate(45deg);
          animation: moveDiamond 2s infinite ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default ProjectContact;
