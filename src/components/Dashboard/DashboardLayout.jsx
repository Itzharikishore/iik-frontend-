import React, { useState } from 'react';
import Header from './Header';
import PlantDiagram from '../WaterPlant/PlantDiagram';
import AttackSelector from '../AttackPanel/AttackSelector';
import ResponseLog from '../AILog/ResponseLog';
import TwinChart from '../Charts/TwinChart';
import GapPanel from '../GapSummary/GapPanel'; // ADD THIS
import Placeholder from '../UI/Placeholder';
import './DashboardLayout.css';

const DashboardLayout = () => {
  const [attackedStage, setAttackedStage] = useState(null);
  const [attackType, setAttackType] = useState(null);

  const handleAttackInject = (attackData) => {
    console.log('=== ATTACK INJECTED ===');
    console.log('Full Attack Data:', attackData);
    
    setAttackedStage(attackData.targetStage);
    setAttackType(attackData.attackType);
    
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
            
            <TwinChart 
              attackedStage={attackedStage}
              attackType={attackType}
            />
            
            {/* REPLACE PLACEHOLDER WITH GAP PANEL */}
            <GapPanel 
              attackedStage={attackedStage}
              attackType={attackType}
            />
          </div>
          
          <div className="right-panel">
            <AttackSelector onAttackInject={handleAttackInject} />
            
            <Placeholder 
              title="Twin Divergence" 
              subtitle="Anomaly detection meter"
              height="180px"
            />
            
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