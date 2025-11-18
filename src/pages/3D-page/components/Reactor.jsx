import React from 'react';
import { Text } from '@react-three/drei';

const Reactor = ({ position, data, onHover, onClick }) => {
  const getHealthColor = (health) => {
    if (health > 80) return '#48bb78';
    if (health > 60) return '#ecc94b';
    return '#f56565';
  };

  const health = data?.health || 88;

  return (
    <group 
      position={position}
      onPointerOver={() => onHover && onHover('Reactor Bank')}
      onPointerOut={() => onHover && onHover(null)}
      onClick={() => onClick && onClick('Reactor Bank')}
    >
      {/* Reactor Core */}
      <mesh castShadow>
        <cylinderGeometry args={[3, 3, 8, 16]} />
        <meshStandardMaterial color="#2d3748" />
      </mesh>

      {/* Cooling Fins */}
      {[...Array(12)].map((_, i) => (
        <mesh 
          key={i}
          position={[3.2, 0, 0]}
          rotation={[0, (Math.PI / 6) * i, 0]}
          castShadow
        >
          <boxGeometry args={[4, 7, 0.2]} />
          <meshStandardMaterial color="#4a5568" />
        </mesh>
      ))}

      {/* Bushings */}
      <mesh position={[0, 4, 2]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 1.2, 8]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <mesh position={[0, 4, -2]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 1.2, 8]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>

      {/* Health Indicator */}
      <mesh position={[0, 6, 0]}>
        <cylinderGeometry args={[1, 1, 0.2, 16]} />
        <meshStandardMaterial color={getHealthColor(health)} />
      </mesh>

      {/* Labels */}
      <Text
        position={[0, 12, 0]}
        fontSize={1}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        Reactor Bank
      </Text>

      <Text
        position={[0, -5, 0]}
        fontSize={0.7}
        color="#ecc94b"
        anchorX="center"
        anchorY="middle"
      >
        {health}% Health
      </Text>

      {/* Magnetic Field Visualization */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4, 0.1, 8, 32]} />
        <meshStandardMaterial 
          color="#00b894"
          transparent
          opacity={0.3}
          emissive="#00b894"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  );
};

export default Reactor;