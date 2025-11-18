import React from 'react';

const InfoPanel = ({ selectedComponent, realTimeData, hoveredComponent }) => {
  const component = selectedComponent || hoveredComponent;

  const getComponentData = () => {
    if (!component) return null;

    const dataMap = {
      'Transformer transformer-1': realTimeData['transformer-1'],
      'Transformer transformer-2': realTimeData['transformer-2'],
      '400kV Busbar': realTimeData['busbar-400kV'],
      '220kV Busbar': realTimeData['busbar-220kV'],
      'Circuit Breaker breaker-b1': realTimeData['breaker-b1'],
      'Circuit Breaker breaker-b2': realTimeData['breaker-b2'],
      'Transmission Tower 400kV': realTimeData['tower-400kV-1'],
      'Transmission Tower 220kV': realTimeData['tower-220kV-1'],
      'Reactor Bank': realTimeData['reactor-1'],
      'Isolator': { health: 95, status: 'operational' },
      'Control Room': { health: 98, status: 'operational' }
    };

    return dataMap[component] || generateMockData(component);
  };

  const generateMockData = (component) => {
    return {
      voltage: component.includes('400kV') ? 398 + Math.random() * 4 : 218 + Math.random() * 4,
      current: 500 + Math.random() * 300,
      temperature: 60 + Math.random() * 20,
      load: 70 + Math.random() * 20,
      health: 80 + Math.random() * 15,
      status: 'operational',
      lastMaintenance: '2024-01-15',
      anomalyScore: Math.random() * 10,
    };
  };

  const data = getComponentData();

  const getHealthColor = (health) => {
    if (health > 80) return '#00b894';
    if (health > 60) return '#fdcb6e';
    return '#e17055';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return '#00b894';
      case 'degraded': return '#fdcb6e';
      case 'fault': return '#e17055';
      case 'maintenance': return '#6c5ce7';
      default: return '#636e72';
    }
  };

  if (!component) {
    return (
      <div className="panel">
        <h3>Substation Overview</h3>
        <div className="component-info">
          <p>Hover or click on any component to view detailed information</p>
        </div>
        <div className="overview-stats">
          <h4>System Summary</h4>
          <div className="parameter-grid">
            <div className="parameter">
              <span>Total Load:</span>
              <span className="parameter-value">78%</span>
            </div>
            <div className="parameter">
              <span>Active Alarms:</span>
              <span className="parameter-value" style={{color: '#00b894'}}>0</span>
            </div>
            <div className="parameter">
              <span>System Health:</span>
              <span className="parameter-value" style={{color: '#00b894'}}>92%</span>
            </div>
            <div className="parameter">
              <span>Power Flow:</span>
              <span className="parameter-value" style={{color: '#00b894'}}>Normal</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="panel">
      <h3>{component}</h3>
      <div className="component-info">
        {data && (
          <>
            <div className="status-header">
              <span>Status:</span>
              <span 
                className="status-value"
                style={{color: getStatusColor(data.status)}}
              >
                {data.status?.toUpperCase() || 'OPERATIONAL'}
              </span>
            </div>
            
            <div className="health-indicator">
              <div 
                className="health-bar"
                style={{
                  width: `${data.health}%`,
                  backgroundColor: getHealthColor(data.health)
                }}
              ></div>
            </div>
            <div className="health-text">
              Health: {Math.round(data.health)}%
            </div>

            <div className="parameter-grid">
              {data.voltage && (
                <div className="parameter">
                  <span>Voltage:</span>
                  <span className="parameter-value">{Math.round(data.voltage)} kV</span>
                </div>
              )}
              {data.current && (
                <div className="parameter">
                  <span>Current:</span>
                  <span className="parameter-value">{Math.round(data.current)} A</span>
                </div>
              )}
              {data.temperature && (
                <div className="parameter">
                  <span>Temperature:</span>
                  <span 
                    className="parameter-value"
                    style={{color: data.temperature > 80 ? '#e17055' : '#00b894'}}
                  >
                    {Math.round(data.temperature)}°C
                  </span>
                </div>
              )}
              {data.load && (
                <div className="parameter">
                  <span>Load:</span>
                  <span 
                    className="parameter-value"
                    style={{color: data.load > 85 ? '#e17055' : data.load > 70 ? '#fdcb6e' : '#00b894'}}
                  >
                    {Math.round(data.load)}%
                  </span>
                </div>
              )}
              
              <div className="parameter">
                <span>Last Maintenance:</span>
                <span className="parameter-value">{data.lastMaintenance}</span>
              </div>
              <div className="parameter">
                <span>Anomaly Score:</span>
                <span 
                  className="parameter-value"
                  style={{color: data.anomalyScore > 7 ? '#e17055' : data.anomalyScore > 4 ? '#fdcb6e' : '#00b894'}}
                >
                  {data.anomalyScore?.toFixed(1) || '0.0'}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default InfoPanel;