import React from 'react';
import HVBanner from '../components/services/hv/HVBanner';
import HVContent from '../components/services/hv/HVContent';
import HVSection from '../components/services/hv/HVSection';
import DistributionSection from '../components/services/hv/DistributionSection';

const HVPage = () => {
  return (
    <>
      <HVBanner />
      <HVContent />
      <HVSection />
      <DistributionSection />

    </>
  );
};

export default HVPage;
