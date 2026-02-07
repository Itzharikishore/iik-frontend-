import React from 'react';
import WaterTank from './WaterTank';
import './PlantDiagram.css';

const PlantDiagram = ({ attackedStage = null, attackType = null }) => {
  
  console.log('PlantDiagram Render - attackedStage:', attackedStage, 'attackType:', attackType);
  
  // Determine state for each stage
  const getStageState = (stageId) => {
    console.log(`Checking stage ${stageId} against attacked ${attackedStage}`);
    
    if (attackedStage === stageId) {
      console.log(`MATCH! Stage ${stageId} is attacked with type ${attackType}`);
      // Different states based on attack type
      if (attackType === 'contamination') return 'contaminated';
      if (attackType === 'overflow_attack') return 'critical';
      return 'attacked';
    }
    return 'normal';
  };
  
  // Adjust level based on attack
  const getStageLevel = (stageId, defaultLevel) => {
    if (attackedStage === stageId && attackType === 'overflow_attack') {
      return 980; // Near overflow
    }
    return defaultLevel;
  };
  
  return (
    <div className="plant-diagram">
      <div className="plant-header">
        <h2>Water Treatment Plant - Complete Process</h2>
        <p className="plant-subtitle">6-Stage Real-time Visualization</p>
      </div>
      
      <div className="plant-tanks">
        {/* Stage 1: Raw Water Intake */}
        <WaterTank
          id="stage1"
          label="Stage 1: Raw Water"
          capacity={1000}
          currentLevel={getStageLevel('stage1', 850)}
          sensorId="LIT101"
          state={getStageState('stage1')}
          plcId="P101"
          pumpStatus="ON"
          pumpFlow="2.3"
          valveStatus="OPEN"
          valvePercent="75"
        />
        
        {/* Stage 2: Chemical Dosing */}
        <WaterTank
          id="stage2"
          label="Stage 2: Chemical Dosing"
          capacity={800}
          currentLevel={getStageLevel('stage2', 640)}
          sensorId="LIT201"
          state={getStageState('stage2')}
          plcId="P201"
          pumpStatus="ON"
          pumpFlow="2.1"
          valveStatus="OPEN"
          valvePercent="70"
        />
        
        {/* Stage 3: Filtration */}
        <WaterTank
          id="stage3"
          label="Stage 3: Filtration"
          capacity={900}
          currentLevel={getStageLevel('stage3', 720)}
          sensorId="LIT301"
          state={getStageState('stage3')}
          plcId="P301"
          pumpStatus="ON"
          pumpFlow="1.9"
          valveStatus="OPEN"
          valvePercent="68"
        />
        
        {/* Stage 4: UV Treatment */}
        <WaterTank
          id="stage4"
          label="Stage 4: UV Treatment"
          capacity={750}
          currentLevel={getStageLevel('stage4', 525)}
          sensorId="LIT401"
          state={getStageState('stage4')}
          plcId="P401"
          pumpStatus="ON"
          pumpFlow="1.7"
          valveStatus="OPEN"
          valvePercent="65"
        />
        
        {/* Stage 5: pH Adjustment */}
        <WaterTank
          id="stage5"
          label="Stage 5: pH Adjust"
          capacity={800}
          currentLevel={getStageLevel('stage5', 560)}
          sensorId="LIT501"
          state={getStageState('stage5')}
          plcId="P501"
          pumpStatus="ON"
          pumpFlow="1.6"
          valveStatus="OPEN"
          valvePercent="72"
        />
        
        {/* Stage 6: Clean Water Storage */}
        <WaterTank
          id="stage6"
          label="Stage 6: Clean Water"
          capacity={1200}
          currentLevel={getStageLevel('stage6', 840)}
          sensorId="LIT601"
          state={getStageState('stage6')}
          plcId="P601"
          pumpStatus="ON"
          pumpFlow="1.5"
          valveStatus="OPEN"
          valvePercent="80"
        />
      </div>
      
      {/* Process Flow Legend */}
      <div className="process-legend">
        <div className="legend-item">
          <span className="legend-number">1</span>
          <span className="legend-text">Raw Water Intake</span>
        </div>
        <div className="legend-arrow">→</div>
        <div className="legend-item">
          <span className="legend-number">2</span>
          <span className="legend-text">Chemical Dosing</span>
        </div>
        <div className="legend-arrow">→</div>
        <div className="legend-item">
          <span className="legend-number">3</span>
          <span className="legend-text">Filtration</span>
        </div>
        <div className="legend-arrow">→</div>
        <div className="legend-item">
          <span className="legend-number">4</span>
          <span className="legend-text">UV Treatment</span>
        </div>
        <div className="legend-arrow">→</div>
        <div className="legend-item">
          <span className="legend-number">5</span>
          <span className="legend-text">pH Adjustment</span>
        </div>
        <div className="legend-arrow">→</div>
        <div className="legend-item">
          <span className="legend-number">6</span>
          <span className="legend-text">Clean Storage</span>
        </div>
      </div>
    </div>
  );
};

export default PlantDiagram;
