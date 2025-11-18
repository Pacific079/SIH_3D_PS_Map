import React from 'react';
import { Text } from '@react-three/drei';

const TransformerBay = ({ position, id, data, onHover, onClick }) => {
  const getHealthColor = (health) => {
    if (health > 80) return '#48bb78';
    if (health > 60) return '#ecc94b';
    return '#f56565';
  };

  const getTemperatureColor = (temp) => {
    if (!temp) return '#48bb78';
    if (temp < 70) return '#48bb78';
    if (temp < 85) return '#ecc94b';
    return '#f56565';
  };

  const health = data?.health || 100;
  const temperature = data?.temperature || 65;
  const load = data?.load || 75;

  return (
    <group 
      position={position}
      onPointerOver={() => onHover && onHover(`Transformer ${id}`)}
      onPointerOut={() => onHover && onHover(null)}
      onClick={() => onClick && onClick(`Transformer ${id}`)}
    >
      {/* Main Tank */}
      <mesh castShadow>
        <cylinderGeometry args={[4, 4, 12, 16]} />
        <meshStandardMaterial color="#2d3748" />
      </mesh>

      {/* Radiators */}
      <mesh position={[5, 0, 0]} castShadow>
        <boxGeometry args={[0.6, 10, 3]} />
        <meshStandardMaterial color="#4a5568" />
      </mesh>
      <mesh position={[-5, 0, 0]} castShadow>
        <boxGeometry args={[0.6, 10, 3]} />
        <meshStandardMaterial color="#4a5568" />
      </mesh>

      {/* Bushings */}
      <mesh position={[2, 6, 2]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 1.5, 8]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <mesh position={[-2, 6, 2]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 1.5, 8]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>

      {/* Cooling Fans */}
      {[0, 1, 2].map((i) => (
        <mesh 
          key={i}
          position={[5.5, -4 + i * 4, 0]} 
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
        >
          <cylinderGeometry args={[1, 1, 0.3, 6]} />
          <meshStandardMaterial color="#a0aec0" />
        </mesh>
      ))}

      {/* Health Indicator */}
      <mesh position={[0, 8, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.3, 16]} />
        <meshStandardMaterial color={getHealthColor(health)} />
      </mesh>

      {/* Temperature Glow */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[4.1, 4.1, 12.2, 16]} />
        <meshStandardMaterial 
          color={getTemperatureColor(temperature)}
          transparent
          opacity={0.3}
          emissive={getTemperatureColor(temperature)}
          emissiveIntensity={temperature > 80 ? 0.5 : 0.1}
        />
      </mesh>

      {/* Labels */}
      <Text
        position={[0, 16, 0]}
        fontSize={1.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.03}
        outlineColor="#000000"
      >
        {id.toUpperCase()}
      </Text>

      <Text
        position={[0, -8, 0]}
        fontSize={0.8}
        color="#ecc94b"
        anchorX="center"
        anchorY="middle"
      >
        {load}% Load
      </Text>

      <Text
        position={[0, -10, 0]}
        fontSize={0.6}
        color={getTemperatureColor(temperature)}
        anchorX="center"
        anchorY="middle"
      >
        {temperature}°C
      </Text>
    </group>
  );
};

export default TransformerBay;