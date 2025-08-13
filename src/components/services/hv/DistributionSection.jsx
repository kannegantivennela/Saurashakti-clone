
import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import headhv from "../../../assets/images/headhv.jpg";
import hvdn from "../../../assets/images/hvdn.jpg";
import hvdn2 from "../../../assets/images/hvdn2.jpg";

const DistributionSection = () => {
  return (
    <section className="w-full bg-white">
      
      <div className="relative w-full h-[120px] md:h-[160px] overflow-hidden">
        <img
          src={headhv}
          alt="Design of Electrical Transmission System"
          className="w-full h-full object-cover object-[center_15%]"
        />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <h2 className="text-white text-lg md:text-2xl font-bold text-center leading-snug">
            Design of Electrical Transmission System
          </h2>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        
        <h3 className="text-xl md:text-2xl font-semibold mb-3 text-[#013047]">
          Distribution Networks: Power Flowing Like Veins Through a Living System.
        </h3>
        <p className="text-gray-700 text-lg mb-6">
          <span className="font-semibold text-[#013047]">We provide services for:</span>
        </p>

        
        <ul className="space-y-3 mb-10">
          <li className="flex items-start gap-3">
            <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
            <span>AC Overhead/underground distribution system design</span>
          </li>
          <li className="flex items-start gap-3">
            <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
            <span>Lightning protection and earthing design</span>
          </li>
          <li className="flex items-start gap-3">
            <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
            <span>Capacity expansion and system reinforcement</span>
          </li>
          <li className="flex items-start gap-3">
            <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
            <span>Electrical, civil, and structural design</span>
          </li>
          <li className="flex items-start gap-3">
            <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
            <span>Safety &amp; standards analysis and application</span>
          </li>
          <li className="flex items-start gap-3">
            <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
            <span>Relay and control system configuration</span>
          </li>
        </ul>

        {/* Two images (hvdn & hvdn2) centered */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-10">
          <div className="w-full md:w-1/2 overflow-hidden rounded-lg shadow-lg">
            <img
              src={hvdn}
              alt="Distribution network 1"
              className="w-full h-[320px] md:h-[360px] object-cover object-center"
            />
          </div>
          <div className="w-full md:w-1/2 overflow-hidden rounded-lg shadow-lg">
            <img
              src={hvdn2}
              alt="Distribution network 2"
              className="w-full h-[320px] md:h-[360px] object-cover object-center"
            />
          </div>
        </div>

        
        <div className="max-w-4xl">
          <h4 className="text-lg font-semibold text-[#013047] mt-2">Other Engineering Services we offer:</h4>
          <ul className="list-none mt-3 space-y-2 mb-6">
            {[
              "FEM Analysis",
              "Research and Development Consultancy",
              "Project Management Consultancy",
              "Third Party Inspection",
              "Troubleshooting",
              "Renewable power plant design",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h4 className="text-lg font-semibold text-[#013047] mt-6">We have associates for:</h4>
          <ul className="list-none mt-3 space-y-2 mb-6">
            {["CAD/CAE design", "Architectural services", "Civil consultant"].map((a, i) => (
              <li key={i} className="flex items-start gap-3">
                <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                <span>{a}</span>
              </li>
            ))}
          </ul>

          <h4 className="text-lg font-semibold text-[#013047] mt-6">Product design Service:</h4>
          <p className="mt-2">
            Our holistic and integrated process allows us to support clients at every stage in the product development cycle. Our services can be categorized as following:
          </p>

          <ul className="list-none mt-3 space-y-2 mb-6">
            {["Research and Planning", "Industrial Design", "Engineering Design"].map((p, i) => (
              <li key={i} className="flex items-start gap-3">
                <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <h5 className="text-md font-semibold text-[#013047] mt-6">Research and Planning:</h5>
          <p className="mt-2">
            Our Research and Planning process is built on a foundation of insight, strategy, and purpose. It involves several key stages to ensure your project is positioned for success:
          </p>

          <h6 className="font-semibold text-[#013047] mt-3">Contextual Studies</h6>
          <p className="mt-1">
            Understanding the environment in which your product will be used is essential at the very start of the design process. This phase helps us gather valuable information, uncover industry trends, and explore relevant technologies — giving us the insights needed to create solutions that truly fit your market.
          </p>

          <h6 className="font-semibold text-[#013047] mt-3">Innovation Strategy</h6>
          <p className="mt-1 mb-4">
            Innovation is the key to unlocking new market opportunities and staying ahead of the competition. We develop strategies that align product development with market demands and your broader business goals, ensuring that every idea we pursue is grounded in real potential.
          </p>

          <h5 className="text-md font-semibold text-[#013047] mt-6">Industrial Design:</h5>
          <p className="mt-2">
            Our Industrial Design process brings ideas to life through a structured, creative, and practical approach. It includes several key stages:
          </p>

          <h6 className="font-semibold text-[#013047] mt-3">Conceptual Design</h6>
          <p className="mt-1">
            Concept design is where ideas start to take shape. It’s about understanding and refining the design requirements — transforming initial sketches into practical, usable products that align with both commercial goals and design intent. At this stage, we focus on the overall form, styling, and functional details of the product.
          </p>

          <h6 className="font-semibold text-[#013047] mt-3">Prototyping</h6>
          <p className="mt-1 mb-4">
            Prototyping plays a vital role in the design process. It allows us to test how a product looks, feels, and performs before committing to full-scale production. At SEPL, we recommend developing multiple prototype models before manufacturing to validate every design decision and ensure the final product delivers on both function and quality.
          </p>

          <h5 className="text-md font-semibold text-[#013047] mt-6">Engineering Design:</h5>
          <p className="mt-2">
            Our Engineering Design process brings together technical expertise, creative thinking, and practical experience to turn concepts into reality. It includes several critical stages:
          </p>

          <h6 className="font-semibold text-[#013047] mt-3">Mechanical Engineering</h6>
          <p className="mt-1">
            We follow a structured engineering approach built on years of hands-on experience and technical know-how. Our expertise covers mechanical system design, electro-mechanical integration, detailed 3D CAD modelling, material and process selection, tolerance analysis, and precise 2D production drawings. Every detail is considered to ensure your product is engineered for performance, reliability, and efficiency.
          </p>

          <h6 className="font-semibold text-[#013047] mt-3">Simulation</h6>
          <p className="mt-1 mb-4">
            Simulation plays a crucial role in designing products that are not just functional, but also safe, reliable, and efficient. By testing concepts virtually during the development phase, we can identify risks early, improve product safety, and reduce both development time and manufacturing costs.
          </p>

          <h5 className="text-md font-semibold text-[#013047] mt-6">Product Testing &amp; Validation:</h5>
          <p className="mt-2">
            We deliver products that are robust and safe, and perform well under the rigours of anticipated use and misuse. Meeting statutory regulation and compliance is essential, however understanding and ensuring the product performs well under the rigours of use and application is key to maintaining consumer confidence in the product and the brand.
          </p>

          <h5 className="text-md font-semibold text-[#013047] mt-6">Description for our Service:</h5>
          <p className="mt-2">
            Our Government Liaisoning Service is focused on facilitating smooth communication with the Department of Electrical Inspectorate (CEIG – Chief Electrical Inspector to Government) to secure necessary approvals under the Electricity Act, 2003 and Central Electricity Authority Regulations, 2010. The objective is to ensure strict compliance with safety provisions, minimizing risks to human life, animal life, property, and equipment.
          </p>

          <p className="mt-2">
            One of the most challenging aspects of installing LT/HT systems, generators, or renewable energy setups is navigating the approval process with CEIG. We take that complexity off your hands. From preparing detailed drawings to managing online submissions and coordinating inspections — we handle the entire process, ensuring full compliance and hassle-free approvals for your installations.
          </p>

          <p className="mt-2">
            We handle the entire online process – ensuring compliance from drawing preparation to inspection scheduling – for the following installations:
          </p>

          <ul className="list-none mt-3 space-y-2 mb-8">
            {[
              "Transformer & HT breaker",
              "Feeder Bay & Substations",
              "Capacitor Bank",
              "Transmission Line, UG Cable",
              "Captive & Standby Generating Plant",
              "Reactors",
              "HT motor",
              "Solar/Wind Turbine",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <FaCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DistributionSection;
