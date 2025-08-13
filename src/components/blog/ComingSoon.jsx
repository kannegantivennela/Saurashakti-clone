import React from 'react';
import footerBg from '../../assets/images/footer-bg.jpg';

const ComingSoon = () => {
  return (
    <div
      className="w-full h-[500px] bg-cover bg-center relative"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      {/* Green overlay with transparency */}
      <div className="absolute inset-0 bg-green-600 opacity-80"></div>

      {/* Centered content */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-white text-center px-4">
        <p className="text-sm font-semibold mb-2">Our Blogs Will Be Published Here</p>
        <h2 className="text-4xl md:text-5xl font-extrabold">COMING SOON!</h2>
      </div>
    </div>
  );
};

export default ComingSoon;
