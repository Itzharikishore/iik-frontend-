import React, { useState, useEffect } from 'react';
import './GapPanel.css';

const GapPanel = ({ attackedStage, attackType }) => {
  const [gaps, setGaps] = useState([]);

  // Add gap when attack is mitigated
  useEffect(() => {
    if (attackedStage && attackType) {
      // Wait for mitigation to complete (7.5 seconds after attack)
      setTimeout(() => {
        addGap(attackedStage, attackType);
      }, 7500);
    }
  }, [attackedStage, attackType]);

  const addGap = (stage, type) => {
    const newGap = {
      id: Date.now(),
      stage: getStageName(stage),
      vulnerability: getVulnerability(type),
      severity: getSeverity(type),
      riskScore: getRiskScore(type),
      timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
      mitigationSteps: getMitigationSteps(type)
    };

    setGaps(prev => [newGap, ...prev].slice(0, 5)); // Keep only last 5 gaps
  };

  const getStageName = (stageId) => {
    const names = {
      stage1: 'Raw Water Intake',
      stage2: 'Chemical Dosing',
      stage3: 'Filtration',
      stage4: 'UV Treatment',
      stage5: 'pH Adjustment',
      stage6: 'Clean Water Storage'
    };
    return names[stageId] || stageId;
  };

  const getVulnerability = (type) => {
    const vulnerabilities = {
      sensor_spoofing: 'Missing sensor validation',
      plc_manipulation: 'PLC lacks input verification',
      genai_attack_1: 'Unknown attack vector detected',
      overflow_attack: 'No overflow protection mechanism',
      contamination: 'Chemical monitoring insufficient',
      denial_of_service: 'Network resilience inadequate'
    };
    return vulnerabilities[type] || 'Security gap identified';
  };

  const getSeverity = (type) => {
    const severities = {
      sensor_spoofing: 'medium',
      plc_manipulation: 'high',
      genai_attack_1: 'critical',
      overflow_attack: 'critical',
      contamination: 'critical',
      denial_of_service: 'high'
    };
    return severities[type] || 'medium';
  };

  const getRiskScore = (type) => {
    const scores = {
      sensor_spoofing: 6.5,
      plc_manipulation: 8.2,
      genai_attack_1: 9.3,
      overflow_attack: 8.7,
      contamination: 9.1,
      denial_of_service: 7.8
    };
    return scores[type] || 7.0;
  };

  const getMitigationSteps = (type) => {
    const steps = {
      sensor_spoofing: [
        'Implement sensor redundancy',
        'Add cryptographic validation',
        'Deploy anomaly detection'
      ],
      plc_manipulation: [
        'Enable PLC authentication',
        'Implement input sanitization',
        'Add access control lists'
      ],
      genai_attack_1: [
        'Update threat intelligence',
        'Enhance monitoring systems',
        'Implement AI-based defense'
      ],
      overflow_attack: [
        'Install overflow sensors',
        'Add emergency shutoff valves',
        'Implement level monitoring'
      ],
      contamination: [
        'Enhance chemical sensors',
        'Add real-time water quality monitoring',
        'Implement automated alerts'
      ],
      denial_of_service: [
        'Deploy network segmentation',
        'Add redundant communication paths',
        'Implement rate limiting'
      ]
    };
    return steps[type] || ['Review security policies', 'Update monitoring', 'Enhance defenses'];
  };

  const clearGaps = () => {
    setGaps([]);
  };

  return (
    <div className="gap-panel">
      <div className="gap-header">
        <div className="gap-title">
          <h3>Cybersecurity Gaps</h3>
          <span className="gap-count">{gaps.length} discovered</span>
        </div>
        {gaps.length > 0 && (
          <button className="clear-button" onClick={clearGaps} title="Clear all gaps">
            🗑️
          </button>
        )}
      </div>

      <div className="gap-list">
        {gaps.length === 0 ? (
          <div className="gap-empty">
            <div className="empty-icon">🛡️</div>
            <p className="empty-text">No gaps discovered yet</p>
            <p className="empty-subtitle">Inject an attack to discover vulnerabilities</p>
          </div>
        ) : (
          gaps.map(gap => (
            <div key={gap.id} className="gap-card">
              <div className="gap-card-header">
                <div className="gap-stage">
                  <span className="stage-icon">⚙️</span>
                  <span className="stage-name">{gap.stage}</span>
                </div>
                <span className={`gap-severity gap-severity--${gap.severity}`}>
                  {gap.severity}
                </span>
              </div>

              <div className="gap-vulnerability">
                <span className="vulnerability-icon">🔓</span>
                <span className="vulnerability-text">{gap.vulnerability}</span>
              </div>

              <div className="gap-risk">
                <div className="risk-label-row">
                  <span className="risk-label">Risk Score</span>
                  <span className="risk-value">{gap.riskScore}/10</span>
                </div>
                <div className="risk-bar">
                  <div 
                    className={`risk-fill risk-fill--${gap.severity}`}
                    style={{ width: `${gap.riskScore * 10}%` }}
                  ></div>
                </div>
              </div>

              <div className="gap-mitigation">
                <span className="mitigation-label">Recommended Actions:</span>
                <ul className="mitigation-steps">
                  {gap.mitigationSteps.slice(0, 2).map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>
              </div>

              <div className="gap-footer">
                <span className="gap-timestamp">Discovered: {gap.timestamp}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default GapPanel;