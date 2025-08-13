import React from 'react';
import EnergyAuditBanner from '../components/services/energyaudit/EnergyAuditBanner';
import EnergyAuditContent from '../components/services/energyaudit/EnergyAuditContent';
import EnergyAuditDetails from '../components/services/energyaudit/EnergyAuditDetails';

const AuditPage = () => {
  return (
    <div>
        <EnergyAuditBanner />
        <EnergyAuditContent />
        <EnergyAuditDetails />

    </div>
  );
};

export default AuditPage;
