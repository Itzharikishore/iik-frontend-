import React, { useState } from 'react';
import Header from './Header';
import PlantDiagram from '../WaterPlant/PlantDiagram';
import AttackSelector from '../AttackPanel/AttackSelector';
import ResponseLog from '../AILog/ResponseLog';
import Placeholder from '../UI/Placeholder';
import './DashboardLayout.css';

const DashboardLayout = () => {
  const [attackedStage, setAttackedStage] = useState(null);
  const [attackType, setAttackType] = useState(null);

  const handleAttackInject = (attackData) => {
    console.log('=== ATTACK INJECTED ===');
    console.log('Full Attack Data:', attackData);
    
    // Set attacked stage
    setAttackedStage(attackData.targetStage);
    setAttackType(attackData.attackType);
    
    // Auto-recover after 8 seconds (for demo)
    setTimeout(() => {
      console.log('=== AUTO RECOVERY ===');
      setAttackedStage(null);
      setAttackType(null);
    }, 8000);
  };

  return (
    <div className="dashboard">
      <Header />
      <main className="dashboard-main">
        <div className="main-content">
          <div className="left-panel">
            <PlantDiagram 
              attackedStage={attackedStage}
              attackType={attackType}
            />
            
            <Placeholder 
              title="Twin vs Real Chart" 
              subtitle="D3.js time-series visualization"
              height="280px"
            />
            
            <Placeholder 
              title="Cybersecurity Gaps" 
              subtitle="Discovered vulnerabilities"
              height="200px"
            />
          </div>
          
          <div className="right-panel">
            <AttackSelector onAttackInject={handleAttackInject} />
            
            <Placeholder 
              title="Twin Divergence" 
              subtitle="Anomaly detection meter"
              height="180px"
            />
            
            {/* REPLACE PLACEHOLDER WITH RESPONSE LOG */}
            <ResponseLog 
              attackedStage={attackedStage}
              attackType={attackType}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;