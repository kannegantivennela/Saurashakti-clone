import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const stats = [
  {
    value: 20,
    suffix: '+',
    title: 'Employees',
    description: 'We have 20+ amazing solar experts for Design & Project Engineers.',
  },
  {
    value: 100,
    suffix: '%',
    title: 'Client Satisfaction',
    description: 'We have achieved 100% client satisfaction through our work.',
  },
  {
    value: 100,
    suffix: '+',
    title: 'Installations',
    description: 'We have 12+ years of experience in installations for our clients.',
  },
];

const StatsSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div ref={ref} className="relative bg-white">
      {/* Top green strip */}
      <div className="w-full h-3 bg-[#E9F7EE]" />

      <div className="py-12 px-6 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-300">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex items-center gap-6 px-6 py-6">
              {/* Number + title */}
              <div className="flex-shrink-0 text-right">
                <h3 className="text-[#00215B] text-4xl md:text-5xl font-bold leading-none">
                  {inView ? <CountUp end={stat.value} duration={2} /> : 0}
                  {stat.suffix}
                </h3>
                <p className="text-[#00215B] font-semibold text-sm md:text-base mt-1">{stat.title}</p>
              </div>

              {/* Description */}
              <div className="text-gray-700 text-sm md:text-base leading-relaxed max-w-[220px]">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom green strip + triangles */}
      <div className="w-full h-4 bg-[#77BC1F] relative">
        <div
          style={{ left: '33.3333%' }}
          className="absolute -top-3 transform -translate-x-1/2 w-0 h-0 border-l-[10px] border-r-[10px] border-b-[10px] border-l-transparent border-r-transparent border-b-white"
        />
        <div
          style={{ left: '66.6666%' }}
          className="absolute -top-3 transform -translate-x-1/2 w-0 h-0 border-l-[10px] border-r-[10px] border-b-[10px] border-l-transparent border-r-transparent border-b-white"
        />
      </div>
    </div>
  );
};

export default StatsSection;
