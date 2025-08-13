import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const values = [
  {
    title: "Partnership",
    description: "United by trust, we value all partners equally in mission.",
    image: "/src/assets/images/core1.jpg",
  },
  {
    title: "Respect",
    description:
      "We respect people, resources, and values that shape our success.",
    image: "/src/assets/images/core2.jpg",
  },
  {
    title: "Excellence",
    description:
      "We ensure excellence through quality, professionalism, and reliability for lasting success.",
    image: "/src/assets/images/core3.jpg",
  },
  {
    title: "Commitment",
    description:
      "Driven by passion and energy, we value initiative and entrepreneurship.",
    image: "/src/assets/images/core4.jpg",
  },
  {
    title: "Sustainability",
    description:
      "We create lasting, impactful, sustainable solutions using our expertise.",
    image: "/src/assets/images/core5.jpg",
  },
  {
    title: "Passion",
    description:
      "Our passionate team drives innovation, constantly improving sustainability and cost-efficiency.",
    image: "/src/assets/images/core6.jpg",
  },
  {
    title: "Integrity",
    description:
      "We uphold integrity, building trusted relationships by consistently honoring our commitments.",
    image: "/src/assets/images/core7.jpg",
  },
];

const OurCoreValues = () => {
  return (
    <div className="bg-[#001f3f] text-white py-16 relative overflow-hidden">
      {/* Green top line */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-green-500" />

      {/* Heading */}
      <h2 className="text-3xl font-bold text-center mb-4">Our Core Values</h2>

      {/* Carousel */}
      <div className="max-w-7xl mx-auto px-4">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          spaceBetween={30}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
        >
          {values.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center text-center px-4">
                <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-white mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm max-w-xs">{item.description}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default OurCoreValues;
