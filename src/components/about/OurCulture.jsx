import React, { useEffect, useRef } from "react";
import cultureImage from "../../assets/images/culture.jpg";

const OurCulture = () => {
  const diamondRef = useRef(null);
  const pos = useRef(0);
  const dir = useRef(1);
  const max = 68;

  const imageRef = useRef(null);

  useEffect(() => {
    // Animate diamond across the line
    const animate = () => {
      pos.current += dir.current;
      if (pos.current >= max || pos.current <= 0) dir.current *= -1;
      if (diamondRef.current) {
        diamondRef.current.style.transform = `translateX(${pos.current}px) translateY(-50%) rotate(45deg)`;
      }
      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  // Cursor-based parallax movement
  const handleMouseMove = (e) => {
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * -20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    imageRef.current.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleMouseLeave = () => {
    imageRef.current.style.transform = "translate(0px, 0px)";
  };

  return (
    <section className="bg-[#001F3F] py-16 px-4 md:px-12 text-white">
      <div className="max-w-6xl mx-auto">
        {/* Line + Diamond + Heading */}
        <div className="flex justify-center items-center mb-4">
          <div className="relative w-[80px] h-[2px] bg-green-500 mr-4">
            <div
              ref={diamondRef}
              className="absolute top-1/2 left-0 w-3 h-3 bg-green-500"
              style={{
                transform: "translateY(-50%) rotate(45deg)",
              }}
            />
          </div>
          <h2 className="text-green-500 font-bold text-lg tracking-wider">
            OUR CULTURE
          </h2>
        </div>

        {/* Subheading */}
        <h3 className="text-white text-2xl text-center font-semibold mb-6">
          Built on Trust, Fueled by Passion
        </h3>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Paragraphs */}
          <div className="text-sm leading-relaxed space-y-4">
            <p>
              Saurashakti Energies employs people who take responsibility and
              turn their knowledge, experience and passion for their profession
              into quality. We value each other and, in addition to active
              participation and an open feedback culture, we rely on transparent
              communication and comprehensive, sustainable actions.
            </p>
            <p>
              We stand up for each other, for our customers and for a bright
              future, powered by clean solar energy. Our engine is the great
              cohesion and the strong community with which we achieve goals that
              would not be achievable on our own, in a spirit of trust and
              partnership.
            </p>
            <p>
              Our fuel is our very own "Saurashakti Energies" with which we
              tackle things ambitiously and passionately, take on new tasks and
              challenges and – at least a little bit – want to save the world,
              wherever our arm can reach.
            </p>
          </div>

          {/* Image with Parallax Effect */}
          <div
            className="w-full h-full overflow-hidden"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img
              ref={imageRef}
              src={cultureImage}
              alt="Culture"
              className="w-full h-auto object-contain transition-transform duration-200"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurCulture;
