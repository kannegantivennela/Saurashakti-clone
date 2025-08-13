import React from 'react';
import { NavLink } from 'react-router-dom';  
import { FaBolt, FaSun, FaSearch } from 'react-icons/fa';
import service1 from '../../assets/images/hv-bg.jpg';
import service2 from '../../assets/images/pv-bg.jpg';
import service3 from '../../assets/images/audit-bg.jpg';
import pvImg from '../../assets/images/whychooseus.jpg';

const services = [
  {
    img: service1,
    icon: <FaBolt />,
    title: 'HV, EHV and (T&D)',
    desc: 'Reliable HV and transmission solutions for efficient power delivery across regions.',
    link: '/services/hv',  
  },
  {
    img: service2,
    icon: <FaSun />,
    title: 'PV Energy',
    desc: 'By generating your own electricity from solar energy, you can reduce reliance and save.',
    link: '/services/pvenergy',
  },
  {
    img: service3,
    icon: <FaSearch />,
    title: 'Energy Audit',
    desc: 'A systematic evaluation of energy use to identify inefficiencies, reduce cost and improve.',
    link: '/services/energyaudit',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#022143] text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Text + Image Section */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left: Centered Heading + Paragraph */}
          <div className="relative">
            {/* Centered over paragraph block */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="flex items-center gap-3 mb-2 relative">
                <div className="relative w-[80px] h-[1px] bg-green-500">
                  <div className="absolute w-3 h-3 bg-green-500 rotate-45 animate-diamond" />
                </div>
                <span className="text-sm font-semibold">Our Motto</span>
              </div>
              <h2 className="text-2xl font-semibold">Why choose us ?</h2>
            </div>

            <p className="text-sm leading-relaxed text-center">
              With the conviction that a completely new energy system based on green technologies is imperative, we
              have been advocating for sustainable energy solutions that create the future — not destroy it — since 2012.
              Every single one of our employees is committed to this future: well-founded, far-sighted, quality-oriented.
              Our solutions should be consistent, our actions should have a positive effect and be economically successful.
              In doing so, we build on a value-based foundation that makes a future possible in the first place: thinking
              and acting together, with respect, commitment and a focus on excellence and sustainability.
            </p>
          </div>

          {/* Right: Image */}
          <div>
            <img
              src={pvImg}
              alt="PV"
              className="rounded-md w-full shadow-md"
            />
          </div>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-300 hover:scale-[1.02] flex flex-col"
            >
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-56 object-cover"  
              />
              <div className="flex justify-center -mt-6 z-10 relative">
                <div className="w-12 h-12 bg-white group-hover:bg-green-600 shadow-md rounded-full flex items-center justify-center text-xl transition-all duration-300">
                  {service.icon}
                </div>
              </div>
              <div className="px-5 pb-5 text-center flex-1 flex flex-col">
                <h4 className="text-[#001F3F] font-semibold text-md mb-1">
                  {service.title}
                </h4>
                <p className="text-sm text-gray-600 flex-1">{service.desc}</p>
              </div>
              <div className="border-t border-gray-300" />
              <NavLink
                to={service.link}
                className="group-hover:bg-green-600 transition-all duration-300 text-center py-4 block text-sm font-semibold group-hover:text-white text-[#003366]"
              >
                Learn More →
              </NavLink>
            </div>
          ))}
        </div>
      </div>

      {/* Diamond Animation Keyframes */}
      <style>
        {`
          @keyframes diamondSlide {
            0% { left: 0; }
            50% { left: calc(100% - 0.75rem); }
            100% { left: 0; }
          }

          .animate-diamond {
            top: -6px;
            left: 0;
            animation: diamondSlide 3s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
};

export default WhyChooseUs;
