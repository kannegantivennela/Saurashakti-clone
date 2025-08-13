import React from 'react';
import AboutBanner from '../components/about/AboutBanner';
import AboutIntro from '../components/about/AboutIntro';
import MissionSection from '../components/about/MissionSection';
import StatsSection from '../components/about/StatsSection';
import WhyChooseUs from '../components/about/WhyChooseUs';
import OurCulture from '../components/about/OurCulture';
import OurCoreValues from '../components/about/OurCoreValues';
import Collaborations from '../components/about/Collaborations';
import ProjectContact from '../components/about/ProjectContact';

const About = () => {
  return (
    <div>
      <AboutBanner />
      <AboutIntro />
      <MissionSection />
      <StatsSection />
      <WhyChooseUs />
      <OurCulture />
      <OurCoreValues />
      <Collaborations />
      <ProjectContact />
      
    </div>
  );
};

export default About;
