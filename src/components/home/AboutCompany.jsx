import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import whoWeAreImg from '../../assets/images/who-we-are.jpg';
import hvImg from '../../assets/images/hv-bg.jpg';
import { gsap } from 'gsap';
// Images
import customizationIcon from '../../assets/images/customizationicon.jpg';
import costIcon from '../../assets/images/costicon.jpg';
import employeeIcon from '../../assets/images/employeeicon.jpg';
import employee2Icon from '../../assets/images/employee2icon.jpg';

const AboutCompany = () => {
  const diamondRef = useRef();
  const lineRef = useRef();
  const { ref: counterRef, inView } = useInView({ triggerOnce: true });
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    if (!diamondRef.current || !lineRef.current) return;
    const lineWidth = lineRef.current.offsetWidth;
    const diamondWidth = diamondRef.current.offsetWidth;
    const maxX = lineWidth - diamondWidth;
    gsap.to(diamondRef.current, {
      x: maxX,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });
  }, []);

  useEffect(() => {
    if (inView) setStartCount(true);
  }, [inView]);

  return (
    <section className="py-16 bg-gradient-to-b from-white to-[#ebf6f2] px-4 md:px-20">
      {/*Green line with diamond */}
      <div className="flex items-center mb-4">
        <div className="flex items-center space-x-2">
          <div ref={lineRef} className="w-24 h-[2px] bg-green-500 relative">
            <div
              ref={diamondRef}
              className="absolute -top-[5px] w-2.5 h-2.5 rotate-45 bg-green-500"
            ></div>
          </div>
          <span className="text-sm font-semibold text-green-500">
            ABOUT COMPANY
          </span>
        </div>
      </div>

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-[#042C2C] mb-10">
        Who We Are
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left side */}
        <div>
          <img
            src={whoWeAreImg}
            alt="Who we are"
            className="w-full rounded-md mb-10"
          />

          <div ref={counterRef} className="flex flex-col md:flex-row gap-6">
            {/* Expert Employees count-up with icon */}
            <div className="bg-[#08213D] text-white px-6 py-8 w-full md:w-1/2 relative overflow-hidden">
              <div className="absolute top-0 left-0 bg-green-200 w-20 h-20 rounded-br-full -z-10"></div>
              <div className="text-center">
                {/* Green circular badge (#86bb46) */}
                <div className="mx-auto mb-3 w-12 h-12 rounded-full flex items-center justify-center bg-[#86bb46]">
                  <img
                    src={employeeIcon}
                    alt="Expert Employees icon"
                    className="w-7 h-7 object-contain object-center"
                  />
                </div>
                <p className="text-2xl font-bold">
                  {startCount && <CountUp end={20} duration={2} />}+
                </p>
                <p className="text-sm mt-2">Expert Employees</p>
              </div>
            </div>

            {/* Installations count-up with icon */}
            <div className="bg-[#A9D463] text-[#08213D] px-6 py-8 w-full md:w-1/2 relative overflow-hidden">
              <div className="absolute top-0 left-0 bg-[#08213D] w-20 h-20 rounded-br-full -z-10"></div>
              <div className="text-center">
                {/* Blue circular badge (#002244) */}
                <div className="mx-auto mb-3 w-12 h-12 rounded-full flex items-center justify-center bg-[#002244]">
                  <img
                    src={employee2Icon}
                    alt="Installations icon"
                    className="w-7 h-7 object-contain object-center"
                  />
                </div>
                <p className="text-2xl font-bold">
                  {startCount && <CountUp end={100} duration={2} />}+
                </p>
                <p className="text-sm mt-2">Installations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div>
          <img
            src={hvImg}
            alt="hv"
            className="w-full h-48 object-cover rounded-md mb-6"
          />
          <p className="text-sm text-gray-700 mb-6">
            <strong>Saurashakti Energies Pvt. Ltd. (SEPL)</strong> is a progressive energy solutions company focused on powering India’s sustainable future. With expertise in <strong>HV & EHV (Substation, Transmission & Distribution systems), Solar PV Plants on Turnkey basis & Energy Audits</strong>. We help industries, businesses, and government bodies build reliable, efficient, and environmentally responsible power systems.
            <br />
            We approach every project with a strong commitment to quality, innovation, and long-term value.
          </p>

          {/* Feature 1 */}
          <div className="mb-6 group transition-all">
            <div className="flex items-start gap-4">
              {/* Circular badge WITHOUT green outline + true front/back flip */}
              <span className="inline-block [perspective:600px]">
                <span className="relative block w-12 h-12 rounded-full bg-green-50 overflow-hidden [transform-style:preserve-3d] transition-transform duration-500 group-hover:[transform:rotateY(180deg)]">
                  {/* Front face */}
                  <span className="absolute inset-0 flex items-center justify-center [backface-visibility:hidden]">
                    <img
                      src={customizationIcon}
                      alt="Customization"
                      className="w-7 h-7 object-contain object-center"
                    />
                  </span>
                  {/* Back face */}
                  <span className="absolute inset-0 flex items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    <img
                      src={customizationIcon}
                      alt="Customization (back)"
                      className="w-7 h-7 object-contain object-center"
                    />
                  </span>
                </span>
              </span>
              <div>
                <h4 className="text-lg font-bold text-[#042C2C] mb-1">
                  Full Customization Facilities
                </h4>
                <p className="text-sm text-gray-600">
                  We offer fully customizable energy solutions tailored to your specific project needs. From design to deployment, every detail is adapted for maximum efficiency and impact.
                </p>
              </div>
            </div>
            <hr className="my-4 border-gray-300" />
          </div>

          {/* Feature 2 */}
          <div className="group transition-all">
            <div className="flex items-start gap-4">
              {/* Circular badge WITHOUT green outline + true front/back flip */}
              <span className="inline-block [perspective:600px]">
                <span className="relative block w-12 h-12 rounded-full bg-green-50 overflow-hidden [transform-style:preserve-3d] transition-transform duration-500 group-hover:[transform:rotateY(180deg)]">
                  {/* Front face */}
                  <span className="absolute inset-0 flex items-center justify-center [backface-visibility:hidden]">
                    <img
                      src={costIcon}
                      alt="Cost Effective"
                      className="w-7 h-7 object-contain object-center"
                    />
                  </span>
                  {/* Back face */}
                  <span className="absolute inset-0 flex items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    <img
                      src={costIcon}
                      alt="Cost Effective (back)"
                      className="w-7 h-7 object-contain object-center"
                    />
                  </span>
                </span>
              </span>
              <div>
                <h4 className="text-lg font-bold text-[#042C2C] mb-1">
                  Cost Effective Operations
                </h4>
                <p className="text-sm text-gray-600">
                  We deliver efficient energy systems that lower operational costs and maximize value. Our solutions ensure long-term savings without compromising performance.
                </p>
              </div>
            </div>
          </div>

          {/* Button */}
          <div className="mt-8">
            <Link to="/about">
              <button className="relative group overflow-hidden bg-green-600 text-white text-sm font-semibold px-6 py-3 rounded-full transition-all duration-[1000ms]">
                <span className="absolute top-0 left-0 w-full h-1/2 bg-[#001f3f] transform scale-y-0 origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
                <span className="absolute bottom-0 left-0 w-full h-1/2 bg-[#001f3f] transform scale-y-0 origin-top transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
                <span className="relative z-10">Know more About Us</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCompany;
