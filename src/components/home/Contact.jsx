import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const Contact = () => {
  const diamondRef = useRef();

  useEffect(() => {
    gsap.to(diamondRef.current, {
      x: 120,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });
  }, []);

  return (
    <section className="bg-[#ebf6f2] py-16 px-4 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* LEFT SIDE */}
        <div>
          {/* Green Line with Diamond  */}
          <div className="flex items-center mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-32 h-[2px] bg-green-500 relative">
                <div
                  ref={diamondRef}
                  className="absolute -top-[5px] w-2.5 h-2.5 rotate-45 bg-green-500"
                ></div>
              </div>
              <span className="text-sm font-semibold text-green-500">CONTACT US</span>
            </div>
          </div>

          {/* Subheading */}
          <h2 className="text-3xl font-bold text-[#042C2C] mb-4">Get in touch with us</h2>

          {/* Paragraph */}
          <p className="text-sm text-gray-700 mb-6 max-w-md">
            We are finding new ways to bring energy to more people in more ways every day, so that all of us can be a part of the changing energy system. Because powering progress means providing reliable, clean and accessible energy for everyone — today and for generations to come.
          </p>

          {/* Call Support */}
          <h4 className="text-green-600 font-semibold text-lg mb-1">Call Support</h4>
          <p className="text-[#08213D] font-semibold mb-4">+91 98254 38383</p>

          {/* Mail */}
          <h4 className="text-green-600 font-semibold text-lg mb-1">Our Mail Address</h4>
          <p className="text-[#08213D] font-semibold">info@saurashaktienergies.com</p>
        </div>

        {/* FORM */}
        <div className="bg-white p-8 shadow-md rounded-lg">
          <form className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                type="text"
                placeholder="Company Name"
                className="border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="email"
                placeholder="sample@gmail.com"
                className="border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                type="tel"
                placeholder="Phone no"
                className="border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>
            <select className="border border-gray-300 px-4 py-3 w-full rounded-md text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400">
              <option>Choose Service</option>
              <option>Solar Solutions</option>
              <option>HV/EHV Substations</option>
              <option>Energy Audit</option>
              <option>Turnkey Projects</option>
            </select>
            <textarea
              placeholder="Text Here..."
              rows="4"
              className="border border-gray-300 px-4 py-3 w-full rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
            ></textarea>
            <button
              type="submit"
              className="bg-green-600 hover:bg-[#08213D] text-white font-semibold px-6 py-3 rounded-full transition-colors duration-300"
            >
              Send Us Mail
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
