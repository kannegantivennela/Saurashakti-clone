import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  FaPhoneAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaSearch,
  FaMapMarkerAlt,
  FaBars,
  FaTimes,
  FaChevronDown
} from 'react-icons/fa';
import logo from '../assets/images/logo.png';

const Navbar = () => {
  const location = useLocation();
  const [prevScrollPos, setPrevScrollPos] = useState(window.scrollY);
  const [visible, setVisible] = useState(true);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  let hoverTimeout;

  const isHeroPage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 50);
      setPrevScrollPos(currentScrollPos);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);

  return (
    <header
      className={`w-full fixed top-0 left-0 z-50 transition-transform duration-300 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="flex items-stretch">
        <div className="flex flex-col justify-center items-center px-4 bg-white z-10">
          <Link to="/">
            <img
              src={logo}
              alt="logo"
              className="w-24 h-24 object-contain mt-2"
            />
          </Link>
        </div>

        <div className="w-[1px] bg-white my-3" />

        <div className="flex-1 w-full flex flex-col">
          <div
            className={`text-sm flex justify-between items-center px-6 py-2 ${
              isHeroPage ? 'bg-transparent text-white' : 'bg-[#001f3f] text-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-green-300" />
              <span className="font-semibold text-base">
                Saurashakti Energies Pvt Ltd
              </span>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <a href="#" className="hover:text-gray-300"><FaLinkedinIn /></a>
              <a href="#" className="hover:text-gray-300"><FaFacebookF /></a>
              <a href="#" className="hover:text-gray-300"><FaInstagram /></a>
              <span className="pl-3 ml-2 border-l border-white/60">
                <a href="#" className="hover:text-gray-300"><FaSearch /></a>
              </span>
            </div>

            <button
              className="md:hidden text-white text-xl"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          <div className={`w-full h-[1px] ${isHeroPage ? 'bg-white/60' : 'bg-gray-300'}`} />

          <div
            className={`flex justify-between items-center px-6 py-3 ${
              isHeroPage ? 'bg-transparent text-white' : 'bg-white text-black'
            }`}
          >
            <ul className="hidden md:flex items-center gap-6 font-medium text-sm">
              <li>
                <NavLink to="/" className={({ isActive }) =>
                  `px-3 py-1 rounded transition-all duration-200 ${
                    isActive ? 'bg-green-500 text-white' : 'hover:bg-green-500 hover:text-white'
                  }`
                }>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={({ isActive }) =>
                  `px-3 py-1 rounded transition-all duration-200 ${
                    isActive ? 'bg-green-500 text-white' : 'hover:bg-green-500 hover:text-white'
                  }`
                }>
                  About Us
                </NavLink>
              </li>
              <li
                className="relative"
                onMouseEnter={() => {
                  clearTimeout(hoverTimeout);
                  setIsServicesOpen(true);
                }}
                onMouseLeave={() => {
                  hoverTimeout = setTimeout(() => setIsServicesOpen(false), 150);
                }}
              >
                <NavLink to="/services" className={({ isActive }) =>
                  `flex items-center gap-1 px-3 py-1 rounded transition-all duration-200 ${
                    isActive ? 'bg-green-500 text-white' : 'hover:bg-green-500 hover:text-white'
                  }`
                }>
                  Services <FaChevronDown className="text-xs mt-0.5" />
                </NavLink>
                {/* Dropdown */}
                <ul
                  className={`absolute top-full left-0 bg-white text-black shadow-lg w-44 rounded-md mt-2 z-20 transition-opacity duration-200 ${
                    isServicesOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                  }`}
                  onMouseEnter={() => clearTimeout(hoverTimeout)}
                  onMouseLeave={() => {
                    hoverTimeout = setTimeout(() => setIsServicesOpen(false), 150);
                  }}
                >
                  <li>
                    <NavLink
                      to="/services/hv"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      HV, EHV and (T&D)
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/services/pvenergy"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      PV Energy
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/services/energyaudit"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      Energy Audit
                    </NavLink>
                  </li>
                </ul>
              </li>
              <li>
                <NavLink to="/blog" className={({ isActive }) =>
                  `px-3 py-1 rounded transition-all duration-200 ${
                    isActive ? 'bg-green-500 text-white' : 'hover:bg-green-500 hover:text-white'
                  }`
                }>
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink to="/gallery" className={({ isActive }) =>
                  `px-3 py-1 rounded transition-all duration-200 ${
                    isActive ? 'bg-green-500 text-white' : 'hover:bg-green-500 hover:text-white'
                  }`
                }>
                  Gallery
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={({ isActive }) =>
                  `px-3 py-1 rounded transition-all duration-200 ${
                    isActive ? 'bg-green-500 text-white' : 'hover:bg-green-500 hover:text-white'
                  }`
                }>
                  Contact Us
                </NavLink>
              </li>
            </ul>

            {/* Support & Button */}
            <div className="hidden md:flex items-center gap-4 pl-4">
              <div className="flex items-center gap-2 border border-white/30 px-3 py-1 rounded bg-white/20 backdrop-blur-sm">
                <div className="bg-green-400 p-1 rounded-full">
                  <FaPhoneAlt className="text-white text-sm" />
                </div>
                <div className="text-xs text-black leading-tight">
                  <div className="font-semibold">Call support</div>
                  <div className="font-bold">+91 8008404021</div>
                </div>
              </div>

              {/* UPDATED: Green base with two-layer hover overlay */}
              <button
                onClick={() => {
                  window.location.href = '/contact#contact';
                }}
                className="relative group overflow-hidden bg-green-500 text-white text-xs font-semibold px-4 py-2 rounded-full transition-all duration-[1000ms]"
              >
                <span className="absolute top-0 left-0 w-full h-1/2 bg-[#001f3f] transform scale-y-0 origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
                <span className="absolute bottom-0 left-0 w-full h-1/2 bg-[#001f3f] transform scale-y-0 origin-top transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
                <span className="relative z-10">REQUEST AN AUDIT</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-[1px] bg-white" />

      {/* === Mobile Menu === */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white text-black px-6 py-4">
          <ul className="flex flex-col gap-4 text-sm">
            <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</NavLink>
            <NavLink to="/about" onClick={() => setIsMobileMenuOpen(false)}>About Us</NavLink>
            <div>
              <NavLink to="/services" onClick={() => setIsMobileMenuOpen(false)} className="flex justify-between items-center">
                Services <FaChevronDown />
              </NavLink>
              <ul className="ml-4 mt-2 flex flex-col gap-2">
                <NavLink to="/services/hv" onClick={() => setIsMobileMenuOpen(false)}>HV, EHV and (T&D)</NavLink>
                <NavLink to="/services/pv-energy" onClick={() => setIsMobileMenuOpen(false)}>PV Energy</NavLink>
                <NavLink to="/services/energy-audit" onClick={() => setIsMobileMenuOpen(false)}>Energy Audit</NavLink>
              </ul>
            </div>
            <NavLink to="/blog" onClick={() => setIsMobileMenuOpen(false)}>Blog</NavLink>
            <NavLink to="/gallery" onClick={() => setIsMobileMenuOpen(false)}>Gallery</NavLink>
            <NavLink to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</NavLink>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
