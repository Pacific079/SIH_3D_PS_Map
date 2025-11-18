import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sky, Environment } from '@react-three/drei';
import './PowerStation3D.css';

// Import only working components
import TransmissionTower from './components/TransmissionTower';
import Busbar from './components/Busbar';
import TransformerBay from './components/TransformerBay';
import CircuitBreaker from './components/CircuitBreaker';
import Isolator from './components/Isolator';
import Reactor from './components/Reactor';
import ControlRoom from './components/ControlRoom';
import PowerFlow from './components/PowerFlow';
import InfoPanel from './components/InfoPanel';
import LayerControls from './components/LayerControls';

const PowerStation3D = () => {
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [hoveredComponent, setHoveredComponent] = useState(null);
  const [realTimeData, setRealTimeData] = useState({});
  const [layers, setLayers] = useState({
    show400kV: true,
    show220kV: true,
    showTransformers: true,
    showPowerFlow: true
  });

  // Initialize real-time data
  useEffect(() => {
    const initialData = {
      'transformer-1': {
        voltage: 398,
        current: 780,
        temperature: 65,
        load: 75,
        health: 85,
        status: 'operational'
      },
      'transformer-2': {
        voltage: 395,
        current: 820,
        temperature: 72,
        load: 82,
        health: 78,
        status: 'operational'
      },
      'breaker-b1': {
        status: 'closed',
        current: 450,
        health: 90
      },
      'breaker-b2': {
        status: 'closed',
        current: 520,
        health: 88
      },
      'busbar-400kV': {
        voltage: 402,
        load: 78
      },
      'busbar-220kV': {
        voltage: 221,
        load: 82
      },
      'tower-400kV-1': {
        health: 92,
        load: 76
      },
      'tower-400kV-2': {
        health: 88,
        load: 74
      },
      'tower-220kV-1': {
        health: 90,
        load: 80
      },
      'tower-220kV-2': {
        health: 85,
        load: 78
      },
      'reactor-1': {
        health: 88
      }
    };
    setRealTimeData(initialData);
  }, []);

  const handleComponentClick = (component) => {
    setSelectedComponent(component);
  };

  const handleLayerToggle = (layer) => {
    setLayers(prev => ({
      ...prev,
      [layer]: !prev[layer]
    }));
  };

  return (
    <div className="power-station-container">
      <div className="substation-header">
        <div className="header-left">
          <h1>400/220 kV Smart Substation Digital Twin</h1>
        </div>
        
        <div className="status-indicators">
          <div className="status-item">
            <div className="status-dot healthy"></div>
            <span>Overall Status: Operational</span>
          </div>
          <div className="status-item">
            <span>Load: 78%</span>
          </div>
        </div>
      </div>

      <div className="main-content">
        <div className="canvas-container">
          <Canvas 
            shadows 
            camera={{ 
              position: [40, 25, 40],
              fov: 50,
              near: 0.1,
              far: 1000
            }}
          >
            <ambientLight intensity={0.6} />
            <directionalLight
              position={[50, 50, 25]}
              intensity={1}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <pointLight position={[0, 30, 0]} intensity={0.3} />
            
            <Sky sunPosition={[100, 20, 100]} />
            <Environment preset="sunset" />
            
            {/* Ground */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
              <planeGeometry args={[200, 200]} />
              <meshStandardMaterial color="#2d5016" />
            </mesh>

            {/* Grid Helper */}
            <gridHelper args={[200, 50, '#444444', '#222222']} position={[0, 0.1, 0]} />

            {/* 400kV Section */}
            {layers.show400kV && (
              <group>
                <TransmissionTower 
                  position={[-50, 0, -30]} 
                  voltage="400kV"
                  data={realTimeData['tower-400kV-1']}
                  onHover={setHoveredComponent}
                  onClick={handleComponentClick}
                />
                <TransmissionTower 
                  position={[-50, 0, 30]} 
                  voltage="400kV"
                  data={realTimeData['tower-400kV-2']}
                  onHover={setHoveredComponent}
                  onClick={handleComponentClick}
                />

                <Busbar 
                  position={[-20, 6, 0]} 
                  rotation={[0, Math.PI / 2, 0]}
                  length={60}
                  voltage="400kV"
                  data={realTimeData['busbar-400kV']}
                  onHover={setHoveredComponent}
                  onClick={handleComponentClick}
                />
              </group>
            )}

            {/* Transformers */}
            {layers.showTransformers && (
              <group>
                <TransformerBay 
                  position={[0, 0, -16]} 
                  id="transformer-1"
                  data={realTimeData['transformer-1']}
                  onHover={setHoveredComponent}
                  onClick={handleComponentClick}
                />
                <TransformerBay 
                  position={[0, 0, 16]} 
                  id="transformer-2"
                  data={realTimeData['transformer-2']}
                  onHover={setHoveredComponent}
                  onClick={handleComponentClick}
                />
              </group>
            )}

            {/* 220kV Section */}
            {layers.show220kV && (
              <group>
                <Busbar 
                  position={[20, 5, 0]} 
                  rotation={[0, Math.PI / 2, 0]}
                  length={50}
                  voltage="220kV"
                  data={realTimeData['busbar-220kV']}
                  onHover={setHoveredComponent}
                  onClick={handleComponentClick}
                />

                <TransmissionTower 
                  position={[50, 0, -20]} 
                  voltage="220kV"
                  data={realTimeData['tower-220kV-1']}
                  onHover={setHoveredComponent}
                  onClick={handleComponentClick}
                />
                <TransmissionTower 
                  position={[50, 0, 20]} 
                  voltage="220kV"
                  data={realTimeData['tower-220kV-2']}
                  onHover={setHoveredComponent}
                  onClick={handleComponentClick}
                />
              </group>
            )}

            {/* Circuit Breakers */}
            <CircuitBreaker 
              position={[-10, 2, -16]} 
              id="breaker-b1"
              data={realTimeData['breaker-b1']}
              onHover={setHoveredComponent}
              onClick={handleComponentClick}
            />
            <CircuitBreaker 
              position={[-10, 2, 16]} 
              id="breaker-b2"
              data={realTimeData['breaker-b2']}
              onHover={setHoveredComponent}
              onClick={handleComponentClick}
            />

            {/* Isolators */}
            <Isolator position={[-14, 2, -16]} />
            <Isolator position={[-14, 2, 16]} />

            {/* Reactors */}
            <Reactor 
              position={[30, 0, -24]} 
              data={realTimeData['reactor-1']}
              onHover={setHoveredComponent}
              onClick={handleComponentClick}
            />

            {/* Control Room */}
            <ControlRoom 
              position={[0, 0, -40]} 
              onHover={setHoveredComponent}
              onClick={handleComponentClick}
            />

            {/* Power Flow Visualization */}
            {layers.showPowerFlow && (
              <PowerFlow 
                paths={[
                  { start: [-50, 16, -30], end: [-20, 10, -16], intensity: 0.8 },
                  { start: [-50, 16, 30], end: [-20, 10, 16], intensity: 0.7 },
                  { start: [0, 8, -16], end: [20, 8, -10], intensity: 0.9 },
                  { start: [0, 8, 16], end: [20, 8, 10], intensity: 0.6 }
                ]}
              />
            )}

            <OrbitControls 
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={20}
              maxDistance={200}
              target={[0, 10, 0]}
            />
          </Canvas>
        </div>

        {/* Control Panels */}
        <div className="control-panels">
          <InfoPanel 
            selectedComponent={selectedComponent} 
            realTimeData={realTimeData}
            hoveredComponent={hoveredComponent}
          />
          
          <LayerControls 
            layers={layers} 
            onToggle={handleLayerToggle}
          />
        </div>
      </div>
    </div>
  );
};

export default PowerStation3D;