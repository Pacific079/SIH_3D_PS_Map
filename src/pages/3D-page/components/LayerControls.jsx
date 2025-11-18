import React from 'react';

const LayerControls = ({ layers, onToggle }) => {
  const layerConfig = [
    { key: 'show400kV', label: '400 kV Layer', color: '#e53e3e' },
    { key: 'show220kV', label: '220 kV Layer', color: '#3182ce' },
    { key: 'showTransformers', label: 'Transformers', color: '#00b894' },
    { key: 'showPowerFlow', label: 'Power Flow', color: '#ffd700' },
  ];

  return (
    <div className="panel">
      <h3>Layer Controls</h3>
      <div className="layer-controls">
        {layerConfig.map((layer) => (
          <div key={layer.key} className="layer-item">
            <div className="layer-info">
              <div 
                className="layer-color-indicator"
                style={{ backgroundColor: layer.color }}
              ></div>
              <span>{layer.label}</span>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={layers[layer.key]}
                onChange={() => onToggle(layer.key)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        ))}
      </div>
      
      <div className="legend">
        <h4>Color Legend</h4>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color healthy"></div>
            <span>Healthy</span>
          </div>
          <div className="legend-item">
            <div className="legend-color warning"></div>
            <span>Warning</span>
          </div>
          <div className="legend-item">
            <div className="legend-color critical"></div>
            <span>Critical</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LayerControls;