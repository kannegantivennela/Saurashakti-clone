import React from "react";
import { NavLink } from "react-router-dom";  
import engineerImg from "../assets/images/engineer.jpg";
import supportIcon from "../assets/images/supporticon.jpg";
import footerBg from "../assets/images/whychooseus.jpg";
import logo from "../assets/images/logo.png";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full">
      {/* GREEN TOP BOX */}
      <div className="bg-[#dcf6e5] py-4 flex justify-center">
        <div className="bg-[#197519] w-[90%] max-w-[1150px] border-4 border-dotted border-white rounded-xl flex items-center justify-center gap-6 px-6 py-4">
          {/* Left Text */}
          <div className="text-white font-semibold text-lg">
            <p>We are committed to sustainable</p>
            <p>energy practices at all times.</p>
          </div>

          
          <div className="w-16 h-16">
            <img
              src={supportIcon}
              alt="Support"
              className="w-full h-full object-contain"
            />
          </div>

          
          <div className="w-20 h-20 -mb-2">
            <img
              src={engineerImg}
              alt="Engineer"
              className="w-full h-full object-contain"
            />
          </div>

          
          <div className="bg-[#003865] px-4 py-2 rounded-full text-white text-sm font-semibold flex flex-col items-start justify-center">
            <span className="text-white text-xs">+91 8008404021</span>
            <span className="text-xs">Support Number</span>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div
        className="bg-cover bg-center text-white pt-12 pb-6 px-4"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 32, 63, 0.95), rgba(0, 32, 63, 0.95)), url(${footerBg})`,
        }}
      >
        <div className="max-w-[1150px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Mission Section */}
          <div>
            <img src={logo} alt="Logo" className="w-32 mb-4" />
            <p className="text-sm">
              We believe in sustainable energy practices that can help preserve
              our planet.
            </p>

            <div className="flex items-center gap-2 mt-4">
              <FaPhoneAlt className="text-green-500" />
              <div>
                <p className="text-sm font-semibold">Call support</p>
                <p className="text-white text-sm">+91 8008404021</p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 text-white text-lg mt-4">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/918008404021"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-2">CONTACT US</h4>
            <div className="flex items-start gap-2 text-sm">
              <FaMapMarkerAlt className="mt-1" />
              <p>
                #1-5-9/74, Second Floor, Green Hills Colony, Street No. 8,
                Habsiguda, Hyderabad, Telangana - 500007
              </p>
            </div>
            <div className="flex items-center gap-2 mt-2 text-sm">
              <FaPhoneAlt />
              <p>+91 8008404021</p>
            </div>
            <div className="flex items-center gap-2 mt-2 text-sm">
              <FaEnvelope />
              <p>info@saurashaktienergies.com</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-2">SERVICE LIST</h4>
            <ul className="text-sm space-y-1">
              <li>
                <NavLink to="/services/hv" className="hover:underline">
                  HV, EHV and (T&D)
                </NavLink>
              </li>
              <li>
                <NavLink to="/services/pvenergy" className="hover:underline">
                  PV Energy
                </NavLink>
              </li>
              <li>
                <NavLink to="/services/energyaudit" className="hover:underline">
                  Energy Audits
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-2">SUBSCRIBE TO NEWSLETTER</h4>
            <p className="text-sm mb-4">
              Get exclusive news & offers through our Saurashakti Energies
              newsletter.
            </p>
            <div className="flex items-center border border-gray-300 rounded-full overflow-hidden">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2 text-sm text-black w-full outline-none"
              />
              <button className="bg-green-600 hover:bg-green-700 px-4 py-2 text-white text-lg font-bold">
                ✈️
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white mt-8 pt-4 flex justify-between items-center text-xs">
          <p>
            © Copyright 2025 Saurashakti Energies Pvt. Ltd. Designed & Developed
            by{" "}
            <span className="text-green-400 font-semibold">INSPIRING WAVE</span>
          </p>
          <a
            href="https://wa.me/918008404021"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-full text-white text-xs flex items-center gap-2"
          >
            <FaWhatsapp /> Saurashakti Energies
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
