import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle, FaPhoneAlt } from "react-icons/fa";
import { MdEngineering, MdOutlineSolarPower, MdOutlineAnalytics } from "react-icons/md";

import energyaudit from "../../../assets/images/energyaudit.jpg";
import ea1 from "../../../assets/images/ea1.jpg";
import auditBg from "../../../assets/images/audit-bg.jpg";

const EnergyAuditContent = () => {
  return (
    <>
      {/* Main Section */}
      <div className="flex flex-col md:flex-row gap-8 px-4 md:px-12 py-12 bg-white">
        {/* Left Sidebar */}
        <div className="md:w-1/3 flex flex-col gap-6">
          {/* Menu */}
          <div className="bg-gray-100 p-4 rounded-lg shadow-md">
            <ul className="space-y-3 font-medium">
              <li>
                <Link
                  to="/services/hv"
                  className="flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-[#001f3f] hover:text-white transition"
                >
                  <MdEngineering /> HV, EHV and (T&D)
                </Link>
              </li>
              <li>
                <Link
                  to="/services/pvenergy"
                  className="flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-[#001f3f] hover:text-white transition"
                >
                  <MdOutlineSolarPower /> PV Energy
                </Link>
              </li>
              <li>
                <Link
                  to="/services/energyaudit"
                  className="flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-[#001f3f] hover:text-white transition"
                >
                  <MdOutlineAnalytics /> Energy Audit
                </Link>
              </li>
            </ul>
          </div>

          {/* Image with call overlay */}
          <div className="relative rounded-lg overflow-hidden shadow-md">
            <img
              src={energyaudit}
              alt="Energy Audit"
              className="w-full h-[450px] object-cover"
            />

            {/* Call Box Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-[#001f3f] text-white flex items-center gap-3 py-3 px-4 cursor-pointer transition-all duration-300 hover:bg-[#003366]">
              <FaPhoneAlt size={20} />
              <div>
                <p className="text-sm">Need Help? Call Us Now</p>
                <p className="text-lg font-bold">+91 8008404021</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="md:w-2/3">
          <h2 className="text-2xl font-bold text-[#001f3f] mb-4">Energy Audit</h2>

          <p className="mb-6 leading-relaxed text-gray-700">
            As per the Energy Conservation Act, 2001, an energy audit involves the verification,
            monitoring, and analysis of energy use, along with recommendations to improve efficiency
            through a cost-benefit approach.
          </p>

          <p className="mb-6 leading-relaxed text-gray-700">
            With energy costs ranking among the top three expenses in most industries, effective energy
            management is key to reducing operational costs. Energy audits help identify where energy
            is being wasted and highlight areas for improvement.
          </p>

          <p className="mb-6 leading-relaxed text-gray-700">
            At Saurashakti Energies, we go beyond just reporting. Our team works with you to turn insights
            into action—helping you optimize energy use, reduce costs, and build a more efficient,
            sustainable operation.
          </p>

          <h3 className="text-lg font-semibold text-[#001f3f] mb-3">Mandatory Energy Audits for High-Power Consumers:</h3>

          <p className="mb-6 leading-relaxed text-gray-700">
            The Energy Conservation Act provides for a biennial energy audit of Designated Consumers in various
            industrial sectors consuming more energy per year than the threshold defined by Bureau of Energy
            Efficiency (BEE), Ministry of Power, Government of India.
          </p>

          <h3 className="text-lg font-semibold text-[#001f3f] mb-3">Our commitment is driven by three core principles:</h3>

          <ul className="space-y-3 text-gray-700 list-none">
            {[
              "We engineer solutions that drive sustainability and long-term value.",
              "We collaborate with a unified vision to power progress.",
              "We care deeply about our people, partners, and the planet."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <FaCheckCircle className="text-green-600 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Images below content */}
      <div className="flex flex-wrap justify-center gap-6 py-12 bg-white">
        {[ea1, auditBg].map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Energy Audit ${idx + 1}`}
            className="w-[300px] h-[200px] object-cover rounded-lg shadow-md"
          />
        ))}
      </div>

      {/* YouTube Video Section */}
      <div className="flex justify-center py-12 bg-white">
        <div className="w-full max-w-4xl aspect-video">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/Q8kd7QynJRg?si=T1vQqNvWMxc1fgXg"
            title="Energy Audit Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>
    </>
  );
};

export default EnergyAuditContent;
