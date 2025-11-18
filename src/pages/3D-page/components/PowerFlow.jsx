import React, { useMemo } from 'react';
import * as THREE from 'three';

const PowerFlow = ({ paths }) => {
  const particleSystems = useMemo(() => {
    return paths.map(path => {
      const particleCount = 15;
      const positions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const progress = Math.random();
        
        positions[i3] = path.start[0] + (path.end[0] - path.start[0]) * progress;
        positions[i3 + 1] = path.start[1] + (path.end[1] - path.start[1]) * progress;
        positions[i3 + 2] = path.start[2] + (path.end[2] - path.start[2]) * progress;
      }

      return { positions, intensity: path.intensity };
    });
  }, [paths]);

  const getFlowColor = (intensity) => {
    if (intensity > 0.8) return [1, 0.2, 0.2];
    if (intensity > 0.6) return [1, 0.8, 0.2];
    return [0.2, 1, 0.2];
  };

  return (
    <group>
      {particleSystems.map((system, index) => (
        <points key={index}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={system.positions.length / 3}
              array={system.positions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.3 * system.intensity}
            sizeAttenuation={true}
            color={new THREE.Color(...getFlowColor(system.intensity))}
            transparent
            opacity={0.8}
            blending={THREE.AdditiveBlending}
          />
        </points>
      ))}

      {/* Draw lines for the paths */}
      {paths.map((path, index) => (
        <line key={index}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([...path.start, ...path.end])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={new THREE.Color(...getFlowColor(path.intensity))}
            transparent
            opacity={0.4}
            linewidth={2}
          />
        </line>
      ))}
    </group>
  );
};

export default PowerFlow;