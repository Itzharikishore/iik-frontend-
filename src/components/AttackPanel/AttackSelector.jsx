import React, { useState } from 'react';
import './AttackSelector.css';

const AttackSelector = ({ onAttackInject }) => {
  const [selectedAttack, setSelectedAttack] = useState('genai_attack_1');
  const [selectedStage, setSelectedStage] = useState('stage3');
  const [isInjecting, setIsInjecting] = useState(false);

  const attacks = [
    {
      id: 'sensor_spoofing',
      name: 'Sensor Spoofing',
      icon: '📡',
      description: 'Manipulate sensor readings',
      severity: 'medium',
      target: 'Sensor'
    },
    {
      id: 'plc_manipulation',
      name: 'PLC Manipulation',
      icon: '🔧',
      description: 'Override control logic',
      severity: 'high',
      target: 'PLC'
    },
    {
      id: 'genai_attack_1',
      name: 'GenAI Attack #1',
      icon: '🤖',
      description: 'Unknown attack pattern',
      severity: 'critical',
      target: 'Multiple'
    },
    {
      id: 'overflow_attack',
      name: 'Overflow Attack',
      icon: '💧',
      description: 'Force tank overflow',
      severity: 'critical',
      target: 'Tank'
    },
    {
      id: 'contamination',
      name: 'Water Contamination',
      icon: '☢️',
      description: 'Inject contaminants',
      severity: 'critical',
      target: 'Chemical'
    },
    {
      id: 'denial_of_service',
      name: 'DoS Attack',
      icon: '🚫',
      description: 'Block system communication',
      severity: 'high',
      target: 'Network'
    }
  ];

  const stages = [
    { id: 'stage1', name: 'Stage 1: Raw Water' },
    { id: 'stage2', name: 'Stage 2: Chemical Dosing' },
    { id: 'stage3', name: 'Stage 3: Filtration' },
    { id: 'stage4', name: 'Stage 4: UV Treatment' },
    { id: 'stage5', name: 'Stage 5: pH Adjustment' },
    { id: 'stage6', name: 'Stage 6: Clean Water' }
  ];

  const handleInject = () => {
    setIsInjecting(true);
    
    // Call parent handler with attack details
    if (onAttackInject) {
      onAttackInject({
        attackType: selectedAttack,
        targetStage: selectedStage,
        timestamp: new Date().toISOString()
      });
    }
    
    // Reset button after 2 seconds
    setTimeout(() => {
      setIsInjecting(false);
    }, 2000);
  };

  const selectedAttackData = attacks.find(a => a.id === selectedAttack);

  return (
    <div className="attack-selector">
      <div className="panel-header">
        <h3>Attack Injection</h3>
        <span className="panel-subtitle">Simulate cybersecurity attacks</span>
      </div>

      {/* Attack Type Selection */}
      <div className="attack-types">
        <h4 className="section-label">Select Attack Type</h4>
        <div className="attack-cards">
          {attacks.map(attack => (
            <label 
              key={attack.id}
              className={`attack-card ${selectedAttack === attack.id ? 'attack-card--selected' : ''}`}
            >
              <input
                type="radio"
                name="attack"
                value={attack.id}
                checked={selectedAttack === attack.id}
                onChange={(e) => setSelectedAttack(e.target.value)}
                hidden
              />
              <div className="attack-card__content">
                <div className="attack-icon">{attack.icon}</div>
                <div className="attack-info">
                  <h5>{attack.name}</h5>
                  <p>{attack.description}</p>
                </div>
                <div className="attack-meta">
                  <span className={`severity severity--${attack.severity}`}>
                    {attack.severity}
                  </span>
                  <span className="target">{attack.target}</span>
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Target Stage Selection */}
      <div className="stage-selection">
        <h4 className="section-label">Target Stage</h4>
        <select 
          className="stage-select"
          value={selectedStage}
          onChange={(e) => setSelectedStage(e.target.value)}
        >
          {stages.map(stage => (
            <option key={stage.id} value={stage.id}>
              {stage.name}
            </option>
          ))}
        </select>
      </div>

      {/* Inject Button */}
      <button 
        className="inject-button"
        onClick={handleInject}
        disabled={isInjecting}
      >
        {isInjecting ? (
          <>
            <div className="button-spinner"></div>
            <span className="button-text">Injecting...</span>
          </>
        ) : (
          <>
            <span className="button-icon">⚠️</span>
            <span className="button-text">Inject Attack</span>
          </>
        )}
      </button>

      {/* Attack Preview */}
      {selectedAttackData && (
        <div className="attack-preview">
          <h4 className="section-label">Attack Preview</h4>
          <div className="preview-content">
            <div className="preview-row">
              <span className="preview-label">Type:</span>
              <span className="preview-value">{selectedAttackData.name}</span>
            </div>
            <div className="preview-row">
              <span className="preview-label">Target:</span>
              <span className="preview-value">
                {stages.find(s => s.id === selectedStage)?.name}
              </span>
            </div>
            <div className="preview-row">
              <span className="preview-label">Impact:</span>
              <span className={`preview-value severity--${selectedAttackData.severity}`}>
                {selectedAttackData.severity.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Recent Attacks History */}
      <div className="attack-history">
        <h4 className="section-label">Recent Attacks</h4>
        <div className="history-list">
          <div className="history-item">
            <span className="history-time">10:32:15</span>
            <span className="history-name">GenAI Attack #1</span>
            <span className="history-status history-status--mitigated">Mitigated</span>
          </div>
          <div className="history-item">
            <span className="history-time">10:28:42</span>
            <span className="history-name">Sensor Spoofing</span>
            <span className="history-status history-status--mitigated">Mitigated</span>
          </div>
          <div className="history-item">
            <span className="history-time">10:15:03</span>
            <span className="history-name">Overflow Attack</span>
            <span className="history-status history-status--mitigated">Mitigated</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttackSelector;