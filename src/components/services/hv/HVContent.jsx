import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle, FaPhoneAlt } from "react-icons/fa";
import { MdEngineering, MdOutlineSolarPower, MdOutlineAnalytics } from "react-icons/md";
import hvImage from "../../../assets/images/hv-bg.jpg";
import hv1 from "../../../assets/images/hv1.jpg";
import hv2 from "../../../assets/images/hv2.jpg";
import hv3 from "../../../assets/images/hv3.jpg";

const HVContent = () => {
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

          {/* Image with overlay */}
          <div className="relative rounded-lg overflow-hidden shadow-md">
            <img
              src={hvImage}
              alt="HV"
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
          <h2 className="text-2xl font-bold text-[#001f3f] mb-4">
            HV, EHV and (T&D)
          </h2>
          <p className="mb-6 leading-relaxed text-gray-700">
            We are a fast-growing startup with hundreds of projects successfully
            executed in the HT & Transmission sector. Known for our outstanding
            services in engineering design and consulting, we focus on delivering
            complete customer satisfaction. Our strength lies in our
            responsiveness and seamless coordination—making it easy for clients
            to connect with engineering experts at every level. This dedication
            to quality and accessibility sets us apart in the industry.
          </p>

          <h3 className="text-lg font-semibold text-[#001f3f] mb-4">
            Our services include:
          </h3>
          <ul className="space-y-3 text-gray-700">
            {[
              "Conceptual/Feasibility studies",
              "Validation of Conceptual design",
              "Equipment Sizing along with process specifications",
              "Electrical Load and Preliminary Utility Summaries",
              "Defining the layers of protection with safety and control devices",
              "Preliminary Plot Plan",
            ].map((service, index) => (
              <li key={index} className="flex items-start gap-2">
                <FaCheckCircle className="text-green-600 mt-1" />
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* YouTube Video Section */}
      <div className="flex flex-col items-center gap-8 py-12 bg-white">
        <div className="w-full md:w-3/4 lg:w-1/2 aspect-video">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/gSPsmEwAfao?si=-9YyEPKguyfWBFZF"
            title="YouTube video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-lg shadow-lg"
          ></iframe>
        </div>

        {/* Image Row */}
        <div className="flex flex-wrap justify-center gap-6">
          {[hv1, hv2, hv3].map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`HV ${index + 1}`}
              className="w-[300px] h-[200px] object-cover rounded-lg shadow-md"
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default HVContent;
