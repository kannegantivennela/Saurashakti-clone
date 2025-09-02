import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';

import hvImg from '../../assets/images/hv-bg.jpg';
import pvImg from '../../assets/images/pv-bg.jpg';
import auditImg from '../../assets/images/audit-bg.jpg';

// Imported replacement icon images
import iconHv from '../../assets/images/iconhv.jpg';
import iconPv from '../../assets/images/iconpv.jpg';
import iconEnergy from '../../assets/images/iconenergy.jpg';

const services = [
  {
    img: hvImg,
    icon: iconHv,
    title: 'HV, EHV and (T&D)',
    desc: 'Reliable HV and transmission solutions for efficient power delivery across projects of all scales.',
    link: '/services/hv',
  },
  {
    img: pvImg,
    icon: iconPv,
    title: 'PV Energy',
    desc: 'By generating your own electricity from solar energy, you can lower your bills and reduce environmental impact.',
    link: '/services/pvenergy',
  },
  {
    img: auditImg,
    icon: iconEnergy,
    title: 'Energy Audit',
    desc: 'A systematic evaluation of energy use to identify inefficiencies, reduce costs, and improve sustainability.',
    link: '/services/energyaudit',
  },
];

const WhatWeOffer = () => {
  const diamondRef = useRef(null);

  useEffect(() => {
    const diamond = diamondRef.current;
    if (!diamond) return;

    const lineEl = diamond.parentElement;
    if (!lineEl) return;

    diamond.style.left = '0px';

    let direction = 1;
    let offset = 0;

    const maxOffset = Math.max(0, lineEl.clientWidth - diamond.clientWidth);
    const step = 1.8;

    let rafId = null;
    const animate = () => {
      offset += direction * step;
      if (offset >= maxOffset) {
        offset = maxOffset;
        direction = -1;
      } else if (offset <= 0) {
        offset = 0;
        direction = 1;
      }

      diamond.style.left = `${offset}px`;

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const handleResize = () => {
      // preserved existing behavior
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="bg-[#f8fbfd] py-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Green Line with Diamond */}
        <div className="relative flex items-center gap-4 mb-6">
          <div className="relative w-[80px] h-[2px] bg-green-600">
            <div
              ref={diamondRef}
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-green-600 rotate-45"
            />
          </div>
          <h3 className="text-lg text-green-600 font-semibold tracking-wider">
            Our Services
          </h3>
        </div>

        {/* Heading & Description */}
        <div className="md:flex md:items-start md:justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#003366]">
              What We Offer
            </h2>
          </div>
          <div className="mt-4 md:mt-0 md:max-w-xl text-gray-700 text-[15px] leading-relaxed">
            We offer a wide range of services in power transmission, solar energy, and energy auditing.
            Our team ensures quality, safety, and sustainability across all projects.
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-300 hover:scale-[1.02] flex flex-col"
            >
              {/* Image */}
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-56 object-cover rounded-xl"
              />

              {/* Icon */}
              <div className="flex justify-center -mt-6 z-10 relative">
                <div className="w-12 h-12 bg-white shadow-md rounded-full overflow-hidden flex items-center justify-center text-xl transition-all duration-300">
                  {/* Increased size; no background or icon color change on hover */}
                  <img
                    src={service.icon}
                    alt={`${service.title} icon`}
                    className="w-9 h-9 object-contain"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="px-5 pb-5 text-center flex-1 flex flex-col">
                <h4 className="text-[#003366] font-semibold text-md mb-1">
                  {service.title}
                </h4>
                <p className="text-sm text-gray-600 flex-1">{service.desc}</p>
              </div>

              {/* Grey Line Divider */}
              <div className="border-t border-gray-300" />

              {/* Learn More Button */}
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
    </section>
  );
};

export default WhatWeOffer;
