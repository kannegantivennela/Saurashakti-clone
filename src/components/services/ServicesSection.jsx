import React from 'react';
import { Link } from 'react-router-dom';
import { FaBolt, FaSolarPanel, FaClipboardList } from 'react-icons/fa';
import hvImg from '../../assets/images/hv-bg.jpg';
import pvImg from '../../assets/images/pv-bg.jpg';
import auditImg from '../../assets/images/audit-bg.jpg';

const services = [
  {
    title: 'HV, EHV and (T&D)',
    desc: 'Reliable HV and transmission solutions for efficient power delivery across...',
    img: hvImg,
    icon: <FaBolt className="text-blue-900 group-hover:text-white transition duration-300" />,
    link: '/services/hv',
  },
  {
    title: 'PV Energy',
    desc: 'By generating your own electricity from solar energy, you can...',
    img: pvImg,
    icon: <FaSolarPanel className="text-green-700 group-hover:text-white transition duration-300" />,
    link: '/services/pvenergy',
  },
  {
    title: 'Energy Audit',
    desc: 'A systematic evaluation of energy use to identify inefficiencies, reduce...',
    img: auditImg,
    icon: <FaClipboardList className="text-blue-900 group-hover:text-white transition duration-300" />,
    link: '/services/energyaudit',
  }
];

const ServicesSection = () => {
  return (
    <div className="bg-gradient-to-br from-green-50 to-white py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-300 hover:scale-[1.02] flex flex-col"
          >
            {/* Image */}
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-44 object-cover"
            />

            {/* Icon */}
            <div className="flex justify-center -mt-6 z-10 relative">
              <div className="w-12 h-12 bg-white group-hover:bg-green-600 shadow-md rounded-full flex items-center justify-center text-xl transition-all duration-300">
                {service.icon}
              </div>
            </div>

            {/* Content */}
            <div className="px-5 pb-5 text-center flex-1 flex flex-col">
              <h4 className="text-[#003366] font-semibold text-md mb-1">
                {service.title}
              </h4>
              <p className="text-sm text-gray-600 flex-1">{service.desc}</p>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-300" />

            {/* Learn More Button */}
            <div className="group-hover:bg-green-600 transition-all duration-300 text-center py-4">
              <Link to={service.link}>
                <button className="text-sm font-semibold group-hover:text-white text-[#003366] transition-colors duration-300">
                  Learn More →
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesSection;
