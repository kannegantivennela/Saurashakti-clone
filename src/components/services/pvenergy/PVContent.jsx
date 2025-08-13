import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle, FaPhoneAlt } from "react-icons/fa";
import { MdEngineering, MdOutlineSolarPower, MdOutlineAnalytics } from "react-icons/md";

import pvimg from "../../../assets/images/pvimg.jpg";
import pv1 from "../../../assets/images/pv1.jpg";
import pv2 from "../../../assets/images/pv2.jpg";

const additionalContent = [
  {
    heading: "Experts in Photovoltaic Energy:",
    paragraphs: [
      "Our experience in the design of large plants on five continents allows us to offer the highest quality and reliability in the projects we work on. Through an experienced team of professionals, we develop the entire necessary process to take the project to the RTB (Ready to Build) phase for photovoltaic plants, transmission lines and substations.",
      "We offer our customers the possibility to calculate the carbon footprint of their activities and to evaluate the reduction of CO2 and other greenhouse gas (GHG) emissions."
    ],
  },
  {
    heading: "With the Background of a Large Company:",
    paragraphs: [
      "SEPL Engineering was founded a decade ago in Hyderabad. As part of SEPL, it has accumulated extensive experience in large international projects and has faced all kinds of challenges to build large plants in many different locations."
    ],
  },
  {
    heading: "Experience Makes Us Reliable:",
    paragraphs: [
      "At SEPL we have a professional team with extensive experience in the construction of photovoltaic plants. In our nearly 12+ years of experience, we have accumulated a large know-how that allows us to undertake projects of any scale, in any climate and anywhere in the world. In the projects in which we participate we are committed to honestly advise our customers and meet the agreed deadlines, maximizing plant production, reducing costs and ensuring maximum quality throughout the process. Each of our plants is built to last and ensure the viability of the investment from the very first day."
    ],
  },
  {
    heading: "Responsibility in All Phases of the Project:",
    paragraphs: [
      "Our ability to purchase equipment allows us to build and operate with the latest advances in technological innovation: from modules and solar trackers to plant control systems are designed to get the most out of the solar plant. That is why we are a benchmark at the photovoltaic energy sector. At SEPL we have a long-term approach that allows us to develop projects with a high degree of reliability. SEPL has all the certifications that accredit it as a trusted EPC constructor, corroborating its commitment to the quality of projects, the health of its workers, the economic growth of the areas where we operate and social responsibility."
    ],
  },
  {
    heading: "Ensuring Optimal Operation:",
    paragraphs: [
      "SEPL O&M‘s tasks are carried out by highly qualified and experienced personnel behind them, orienting us to the customer with maximum security so that his plant operates under the most demanding quality conditions.",
      "Our services range from monitoring and remote control to on-site inspections, preventive and corrective interventions. We currently manage the maintenance of more than 100 MW.",
      "Adapting to the culture of the country in which we develop our projects, we involve and hire local workers who are previously trained. Once the operation is completed, the local jobs are maintained to perform the maintenance functions of the photovoltaic plant."
    ],
  },
  {
    heading: "Guaranteed Operation:",
    paragraphs: [
      "SEPL O&M offers a warranty period between 2 and 3 years, and complete care throughout the life of the photovoltaic plant. In addition, it has a monitoring team that monitors the performance of all plants operating worldwide, working 24 hours a day to anticipate any incident in the plant."
    ],
  },
  {
    heading: "SEPL Sun Manager:",
    paragraphs: [
      "SEPL O&M has developed its own management app, which allows operators to obtain plant data anytime, anywhere. The application allows you to take pictures and collect data even without a connection, and these are synchronized with the server when the connection is resumed, so that changes can be reviewed from any terminal, whether mobile or computer."
    ],
  },
  {
    heading: "Services We Offer:",
    paragraphs: [
      "Technical assistance during the Commissioning and Quality Control phase of Photovoltaic Projects is essential to achieve safe and efficient energisation and power generation of the PV Plant. As well as to minimise the period between energisation and the start of operation of the PV plant. The commissioning work consists of inspections and verifications on the main systems both in the phase prior to the energisation (Cold Commissioning) and in the subsequent phase with the objective that the generation reaches the performance of the PV plant as soon as possible (Hot Commissioning).",
      "Complete and personalised in all areas of the project.",
      "Within the timeframe established with the Project, with experience in pressure situations.",
      "With qualified and experienced staff.",
      "Adapted to the requirements of different technologies (fixed structure, solar trackers, central inverters, string inverters, single-facial modules, glass-glass modules, bifacial modules)Committed to the Client’s objective.",
      "High-quality, customer satisfaction monitoring."
    ],
  },
];

const PVContent = () => {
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

          {/* Image with no icon overlay now */}
          <div className="relative rounded-lg overflow-hidden shadow-md">
            <img
              src={pvimg}
              alt="PV Energy"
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
          <h2 className="text-2xl font-bold text-[#001f3f] mb-4">PV Energy</h2>
          <p className="mb-7 leading-relaxed text-gray-700">
            We offer complete support to our clients for projects across India and
            beyond, delivering customized, reliable solutions for a wide range of
            industries and applications.
          </p>
          <p className="mb-7 leading-relaxed text-gray-700">
            With our Solar EPC (Engineering, Procurement, and Construction)
            services, we provide end-to-end solutions for solar energy projects.
            From feasibility studies and system design to procurement,
            installation, testing, and commissioning—we manage the entire process
            with precision.
          </p>
          <p className="mb-7 leading-relaxed text-gray-700">
            Our goal is to deliver efficient, high-performance, and cost-effective
            solar power systems that help businesses reduce operational costs and
            move toward a sustainable future. Whether it’s rooftop, ground-mounted,
            or hybrid solar installations, we ensure smooth execution, timely
            delivery, and lasting value.
          </p>
          <p className="mb-7 leading-relaxed text-gray-700">
            With Saurashakti Energies, going solar means more than just installing
            panels—it’s about building a cleaner, smarter energy future.
          </p>

          <h3 className="text-lg font-semibold text-[#001f3f] mb-4">Our services include:</h3>
          <ul className="space-y-3 text-gray-700">
            {[
              "Technical support and consulting",
              "Design engineering",
              "Performance",
              "Permitting",
              "Grid and interconnection studies",
              "Civil engineering and water resource studies",
              "Storage",
            ].map((service, index) => (
              <li key={index} className="flex items-start gap-2">
                <FaCheckCircle className="text-green-600 mt-1" />
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Image Row */}
      <div className="flex flex-wrap justify-center gap-6 py-12 bg-white">
        {[pv1, pv2].map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`PV Energy ${index + 1}`}
            className="w-[300px] h-[200px] object-cover rounded-lg shadow-md"
          />
        ))}
      </div>

      
      <div className="max-w-4xl px-4 pb-12 text-left">
        {additionalContent.map(({ heading, paragraphs }, idx) => (
          <div key={idx} className="mb-8">
            <h3 className="text-xl font-semibold text-[#001f3f] mb-4">{heading}</h3>
            {paragraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                className="mb-4 leading-relaxed text-gray-700 flex items-start gap-2"
              >
                <FaCheckCircle className="text-green-600 mt-1 mr-2 flex-shrink-0" />
                <span>{para}</span>
              </p>
            ))}
          </div>
        ))}
      </div>
    </>
  );
};

export default PVContent;
