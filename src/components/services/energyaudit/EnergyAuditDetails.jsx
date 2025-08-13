import React from "react";
import { FaCheckCircle } from "react-icons/fa";

import audit1 from "../../../assets/images/audit1.jpg";
import audit2 from "../../../assets/images/audit2.jpg";
import audit3 from "../../../assets/images/audit3.jpg";

const EnergyAuditDetails = () => {
  const renderListWithTicks = (items) =>
    items.map((item, idx) => (
      <li key={idx} className="flex items-start gap-2 mb-2">
        <FaCheckCircle className="text-green-600 mt-1" />
        <span>{item}</span>
      </li>
    ));

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-12 py-12 bg-white text-gray-800">
      {/* Section 1: Text Content */}
      <h2 className="text-3xl font-bold text-[#001f3f] mb-6 text-left">
        What is an Industrial Energy Audit?
      </h2>
      <p className="mb-6 leading-relaxed text-left">
        Industrial Energy Audit is a comprehensive investigation into the energy consumption of a manufacturing facility. It systematically analyses each stage of the production process, from raw material intake to finished product, with the objective of identifying areas where energy is wasted and pinpointing opportunities for significant cost savings. This analysis encompasses equipment efficiency, process optimization, and resource utilization, aiming to minimize environmental impact and boost operational efficiency.
      </p>

      <h3 className="text-2xl font-semibold text-[#001f3f] mb-4 text-left">
        Benefits of Industrial Energy Audit?
      </h3>
      <ul className="mb-6 list-none pl-0 text-left">
        {renderListWithTicks([
          "Reduced energy costs: Identify and eliminate energy waste, leading to significant financial savings on your utility bills.",
          "Improved environmental footprint: Minimize your carbon footprint by optimizing energy consumption and transitioning to renewable energy sources.",
          "Enhanced process efficiency: Identify and address equipment inefficiencies, boosting production output and quality.",
          "Informed decision-making: Gain accurate data and insights to guide strategic investments in energy-saving technologies and upgrades.",
          "Increased competitive advantage: Demonstrate a commitment to sustainability and cost-effectiveness, enhancing your market appeal."
        ])}
      </ul>

      <h3 className="text-2xl font-semibold text-[#001f3f] mb-4 text-left">
        Applications of Industrial Energy Audit Services
      </h3>
      <p className="mb-6 text-left">
        Manufacturing facilities: across diverse industries like food and beverage, chemical, textile, and automotive.<br />
        Power plants and refineries: Optimizing energy generation and consumption for maximum efficiency.<br />
        Water treatment facilities: Minimizing energy use in water pumping, purification, and distribution.<br />
        Mining and processing operations: Identifying energy-saving opportunities in resource extraction and processing.<br /><br />
        Any industrial facility with complex energy systems and high energy consumption.
      </p>

      <h3 className="text-2xl font-semibold text-[#001f3f] mb-4 text-left">
        Want An Audit for your Manufacturing Unit?
      </h3>
      <h4 className="text-xl font-semibold mb-4 text-left">
        Industrial Energy Audit Services Offers
      </h4>
      <ul className="mb-8 list-none pl-0 text-left">
        {renderListWithTicks([
          "Recommendations to reduce energy consumption and achieve cost savings",
          "Identify areas of energy waste and inefficiency",
          "Implement targeted solutions to reduce energy consumption",
          "Lower operating costs and utility bills",
          "Gain insights into energy consumption patterns and trends",
          "Contribute to environmental sustainability by reducing carbon emissions",
          "Align with green initiatives and corporate social responsibility",
          "Compliance with energy efficiency standards and regulations",
          "Address specific challenges and opportunities for improvement",
          "Adapt to changing energy landscapes and future-proof your operations"
        ])}
      </ul>

      {/* Big Centered Image */}
      <div className="flex justify-center mb-12">
        <img
          src={audit1}
          alt="Industrial Energy Audit"
          className="w-full max-w-4xl rounded-lg shadow-lg object-cover"
        />
      </div>

      {/* Paragraph below the big image */}
      <p className="mb-6 max-w-3xl mx-auto leading-relaxed text-gray-700 text-left">
        Energy audit means the verification, monitoring and analysis of use of energy including submission of technical report containing recommendations for improving energy efficiency with cost benefit analysis and an action plan to reduce energy consumption.
      </p>

      {/* Small Centered Image */}
      <div className="flex justify-center mb-8">
        <img
          src={audit2}
          alt="Energy Audit Report"
          className="w-full max-w-md rounded-lg shadow-md object-contain"
        />
      </div>

      {/* New Content after audit2.jpg */}
      <div className="max-w-3xl mx-auto text-left text-gray-800 mb-8 space-y-6">
        <p>
          It is a crucial step because it provides a means for identifying the most energy consuming areas and solution to reduce the energy consumption thereby increasing energy efficiency. With energy auditing one can easily reduce energy bill between 5% to 25%. Energy Auditing is done by accredited energy auditor which means an auditor possessing qualifications.
        </p>

        <h3 className="text-2xl font-semibold text-[#001f3f]">Industrial Energy Audit Process</h3>
        <p>Our Industrial Energy Audit Services entail:</p>

        <ul className="list-none pl-0">
          {renderListWithTicks([
            "Comprehensive on-site walk-through with a certified Energy Auditor to identify areas that need improvement.",
            "In-depth consultations to align your energy goals with your current operational status.",
            "Comprehensive facility inspections reveal inefficiencies across energy, thermal and power systems.",
            "Expert recommendations providing clear, actionable strategies to maximize efficiency and reduce energy costs."
          ])}
        </ul>
      </div>

      {/* New Small Centered Image audit3.jpg */}
      <div className="flex justify-center mb-8">
        <img
          src={audit3}
          alt="Energy Audit Details"
          className="w-full max-w-md rounded-lg shadow-md object-contain"
        />
      </div>

      {/* More content after audit3.jpg */}
      <div className="max-w-3xl mx-auto text-left text-gray-800 space-y-6">
        <h3 className="text-2xl font-semibold text-[#001f3f]">Types of Energy Audit</h3>
        <p>The types of Energy Audit to be performed depends on:</p>
        <ul className="list-none pl-0">
          {renderListWithTicks([
            "Function and type of industry.",
            "The depth of the final audit should correspond to the potential and magnitude of cost reduction."
          ])}
        </ul>
        <p>Thus, Energy Audits can be classified into two types: Preliminary Audit and Detailed Audit.</p>

        <h4 className="text-xl font-semibold text-[#001f3f]">Preliminary Energy Audit Methodology</h4>
        <p>
          Preliminary energy audit is a relatively quick exercise to:
        </p>
        <ul className="list-none pl-0">
          {renderListWithTicks([
            "Establish energy consumption in the organization.",
            "Estimate the scope for saving.",
            "Identify the most likely and the easiest areas for attention Identify immediate (especially no-/low-cost) improvements/ savings."
          ])}
        </ul>

        <h4 className="text-xl font-semibold text-[#001f3f]">Detailed Energy Audit Methodology</h4>
        <p>
          A comprehensive audit provides a detailed energy project implementation plan for a facility, since it evaluates all major energy using systems. This type of audit offers the most accurate estimate of energy savings and cost. It considers the interactive effects of all projects, accounts for the energy use of all major equipment, and includes detailed energy cost saving calculations and project cost.
        </p>
        <p>
          In a comprehensive audit , one of the key elements is the energy balance. This is based on a inventory of energy using systems, assumptions of current operating conditions and calculations of energy use. This estimated use is then compared to utility bill charges.
        </p>

        <h4 className="text-xl font-semibold text-[#001f3f]">Detailed energy auditing is carried out in three phases:</h4>
        <p>Detailed energy auditing is carried out in three phases: Phase I, II and III.</p>
        <ul className="list-none pl-0">
          {renderListWithTicks([
            "Phase I – Pre Audit Phase",
            "Phase II – Audit Phase",
            "Phase III – Post Audit Phase"
          ])}
        </ul>
      </div>
    </div>
  );
};

export default EnergyAuditDetails;
