import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

import client1 from '../../assets/images/client1.jpg';
import client2 from '../../assets/images/client2.jpg';
import client3 from '../../assets/images/client3.jpg';
import client4 from '../../assets/images/client4.jpg';
import client5 from '../../assets/images/client5.jpg';
import client6 from '../../assets/images/client6.jpg';
import client7 from '../../assets/images/client7.jpg';
import client8 from '../../assets/images/client8.jpg';

const Clients = () => {
  const diamondRef = useRef();
  const scrollRef = useRef();
  const scrollAnim = useRef();

  useEffect(() => {
    
    gsap.to(diamondRef.current, {
      x: 40,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });

    
    scrollAnim.current = gsap.to(scrollRef.current, {
      xPercent: -50,
      duration: 25,
      repeat: -1,
      ease: 'linear',
    });

    
    return () => {
      scrollAnim.current && scrollAnim.current.kill();
    };
  }, []);

  
  const handleMouseEnter = () => {
    scrollAnim.current && scrollAnim.current.pause();
  };

  const handleMouseLeave = () => {
    scrollAnim.current && scrollAnim.current.resume();
  };

  const logos = [
    client1, client2, client3, client4, client5, client6, client7, client8,
  ];

  return (
    <section className="py-16 px-4 md:px-20 bg-gradient-to-b from-white to-[#e9f7f2]">
      {/* Heading */}
      <div className="text-center mb-10">
        <div className="flex justify-center items-center space-x-2">
          <div className="relative w-16 h-[2px] bg-green-500">
            <div
              ref={diamondRef}
              className="absolute -top-[5px] w-2.5 h-2.5 rotate-45 bg-green-500"
            ></div>
          </div>
          <p className="text-sm font-semibold text-green-500">OUR CLIENTS</p>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-[#042C2C] mt-2">
          Trusted by Industry Leaders
        </h2>
      </div>

      {/* Carousel */}
      <div 
        className="overflow-hidden relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={scrollRef}
          className="flex gap-6 w-max"
        >
          {[...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="min-w-[150px] bg-white shadow-md rounded-md flex justify-center items-center p-4 h-[120px]"
            >
              <img
                src={logo}
                alt={`client-${i}`}
                className="max-h-[60px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
