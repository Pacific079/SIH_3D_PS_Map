import React from 'react';
import { Text } from '@react-three/drei';

const Busbar = ({ position, rotation, length, voltage, data, onHover, onClick }) => {
  const getBusbarColor = () => {
    if (!data) return '#a0aec0';
    const load = data.load || 0;
    if (load < 60) return '#48bb78';
    if (load < 85) return '#ecc94b';
    return '#f56565';
  };

  const getVoltageColor = () => {
    return voltage === '400kV' ? '#e53e3e' : '#3182ce';
  };

  return (
    <group 
      position={position}
      rotation={rotation}
      onPointerOver={() => onHover && onHover(`${voltage} Busbar`)}
      onPointerOut={() => onHover && onHover(null)}
      onClick={() => onClick && onClick(`${voltage} Busbar`)}
    >
      {/* Main Busbar */}
      <mesh castShadow>
        <cylinderGeometry args={[0.6, 0.6, length, 16]} />
        <meshStandardMaterial color={getBusbarColor()} />
      </mesh>

      {/* Support Insulators */}
      {[-length/2 + 3, 0, length/2 - 3].map((x, i) => (
        <group key={i} position={[x, -3, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.8, 0.8, 6, 8]} />
            <meshStandardMaterial color="#e2e8f0" />
          </mesh>
          <mesh position={[0, 3, 0]} castShadow>
            <boxGeometry args={[2, 0.4, 1.2]} />
            <meshStandardMaterial color="#4a5568" />
          </mesh>
        </group>
      ))}

      {/* Voltage Label */}
      <Text
        position={[0, 4, 0]}
        fontSize={1}
        color={getVoltageColor()}
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
        outlineWidth={0.03}
        outlineColor="#000000"
      >
        {voltage}
      </Text>

      {/* Load Indicator */}
      {data && (
        <Text
          position={[0, 2, 0]}
          fontSize={0.6}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          Load: {data.load ? Math.round(data.load) : 0}%
        </Text>
      )}
    </group>
  );
};

export default Busbar;