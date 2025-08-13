import { useEffect, useState, useRef } from "react";
import { NavLink } from "react-router-dom";
import hero1 from "../../assets/images/hero1.jpg";
import hero2 from "../../assets/images/hero2.jpg";
import hero3 from "../../assets/images/hero3.jpg";

const slides = [
  {
    image: hero1,
    label: "clean energy drive",
    heading: "Empowering Change",
    subheading:
      "Empowering a sustainable future with smart energy solutions for industries, businesses, and governments.",
  },
  {
    image: hero2,
    label: "carbon-free future",
    heading: "Mission Net Zero",
    subheading:
      "Dedicated to reducing carbon footprint through innovative, efficient, and eco-friendly energy solutions that drive sustainable growth.",
  },
  {
    image: hero3,
    label: "green energy mission",
    heading: "Powering Industries",
    subheading:
      "Delivering reliable, future-ready energy solutions tailored for large-scale operations and critical infrastructure.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [showLabel, setShowLabel] = useState(false);
  const [showHeading, setShowHeading] = useState(false);
  const [showSubheading, setShowSubheading] = useState(false);
  const [showLeftBtn, setShowLeftBtn] = useState(false);
  const [showRightBtn, setShowRightBtn] = useState(false);
  const timeouts = useRef([]);

  const startSequence = () => {
    setShowLabel(false);
    setShowHeading(false);
    setShowSubheading(false);
    setShowLeftBtn(false);
    setShowRightBtn(false);

    timeouts.current.push(setTimeout(() => setShowLabel(true), 400));
    timeouts.current.push(setTimeout(() => setShowHeading(true), 1200));
    timeouts.current.push(setTimeout(() => setShowSubheading(true), 2000));
    timeouts.current.push(setTimeout(() => setShowLeftBtn(true), 3000));
    timeouts.current.push(setTimeout(() => setShowRightBtn(true), 3500));
  };

  useEffect(() => {
    setZoom(false);
    startSequence();
    const tInit = setTimeout(() => setZoom(true), 120);
    timeouts.current.push(tInit);

    const interval = setInterval(() => {
      setZoom(false);
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 10000);

    return () => {
      clearInterval(interval);
      timeouts.current.forEach((tt) => clearTimeout(tt));
      timeouts.current = [];
    };
  }, []);

  useEffect(() => {
    startSequence();
    const t = setTimeout(() => setZoom(true), 250);
    timeouts.current.push(t);
  }, [current]);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background image */}
      <img
        key={current}
        src={slides[current].image}
        alt={slides[current].heading}
        onLoad={() => {
          const t = setTimeout(() => setZoom(true), 40);
          timeouts.current.push(t);
        }}
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[8000ms] ease-linear ${
          zoom ? "scale-110" : "scale-100"
        }`}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(34,122,143,0.85) 0%, rgba(34,122,143,0.75) 45%, rgba(34,122,143,0) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4 text-white text-center">
        <div className="flex flex-col items-center max-w-3xl">
          {/* Label */}
          <div
            className={`bg-white/20 text-white text-sm px-4 py-1 uppercase tracking-wide mb-4 backdrop-blur-sm border border-white/30 transition-all duration-[1000ms] ${
              showLabel ? "animate-riseUp opacity-100" : "opacity-0"
            }`}
            style={{ borderRadius: "0px" }}
          >
            {slides[current].label}
          </div>

          {/* Heading */}
          <h1
            className={`text-3xl md:text-5xl font-semibold mb-4 transition-all duration-[1000ms] ${
              showHeading ? "animate-riseUp opacity-100" : "opacity-0"
            }`}
          >
            {slides[current].heading}
          </h1>

          {/* Subheading */}
          <p
            className={`text-base md:text-lg mb-8 px-2 md:px-0 transition-all duration-[1000ms] ${
              showSubheading ? "animate-riseUp opacity-100" : "opacity-0"
            }`}
          >
            {slides[current].subheading}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <NavLink
              to="/services"
              className={`relative group overflow-hidden px-8 py-3 font-semibold rounded-full text-base bg-[#7ac143] text-white transition-all duration-[1000ms] ${
                showLeftBtn
                  ? "animate-riseUpLeft opacity-100"
                  : "opacity-0"
              }`}
            >
              <span className="absolute top-0 left-0 w-full h-1/2 bg-[#001f3f] transform scale-y-0 origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
              <span className="absolute bottom-0 left-0 w-full h-1/2 bg-[#001f3f] transform scale-y-0 origin-top transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
              <span className="relative z-10">Explore Solutions</span>
            </NavLink>

            <a
              href="https://youtu.be/Q8kd7QynJRg?si=2crlaJYE0JYhh1LX"
              target="_blank"
              rel="noopener noreferrer"
              className={`relative group flex items-center gap-3 text-white text-base font-medium transition-all duration-[1000ms] ${
                showRightBtn
                  ? "animate-riseUpRight opacity-100"
                  : "opacity-0"
              }`}
            >
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center z-10">
                  <div className="w-0 h-0 border-l-[8px] border-l-white border-y-[6px] border-y-transparent ml-[2px]" />
                </div>
                <div className="absolute inset-0 rounded-full border border-white opacity-0 group-hover:animate-ping" />
                <div className="absolute inset-0 rounded-full border border-white opacity-0 group-hover:animate-ping delay-200" />
              </div>
              <span className="z-10">Energy Audit</span>
            </a>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes riseUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-riseUp {
            animation: riseUp 1s ease forwards;
          }
          @keyframes riseUpLeft {
            from { opacity: 0; transform: translate( -40px, 40px ); }
            to { opacity: 1; transform: translate(0, 0); }
          }
          .animate-riseUpLeft {
            animation: riseUpLeft 1s ease forwards;
          }
          @keyframes riseUpRight {
            from { opacity: 0; transform: translate( 40px, 40px ); }
            to { opacity: 1; transform: translate(0, 0); }
          }
          .animate-riseUpRight {
            animation: riseUpRight 1s ease forwards;
          }
        `}
      </style>
    </section>
  );
}
