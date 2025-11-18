import React from 'react';
import { Text } from '@react-three/drei';

const TransmissionTower = ({ position, voltage, data, onHover, onClick }) => {
  const getTowerColor = () => {
    if (!data) return '#4a5568';
    if (data.health > 80) return '#48bb78';
    if (data.health > 60) return '#ecc94b';
    return '#f56565';
  };

  return (
    <group 
      position={position}
      onPointerOver={() => onHover && onHover(`Transmission Tower ${voltage}`)}
      onPointerOut={() => onHover && onHover(null)}
      onClick={() => onClick && onClick(`Transmission Tower ${voltage}`)}
    >
      {/* Main Tower Structure */}
      <mesh castShadow>
        <cylinderGeometry args={[0.8, 1.5, 25, 8]} />
        <meshStandardMaterial color={getTowerColor()} />
      </mesh>
      
      {/* Cross Arms */}
      <mesh position={[0, 18, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <boxGeometry args={[12, 0.3, 0.3]} />
        <meshStandardMaterial color="#2d3748" />
      </mesh>
      
      <mesh position={[0, 12, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <boxGeometry args={[10, 0.3, 0.3]} />
        <meshStandardMaterial color="#2d3748" />
      </mesh>

      <mesh position={[0, 6, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <boxGeometry args={[8, 0.3, 0.3]} />
        <meshStandardMaterial color="#2d3748" />
      </mesh>

      {/* Insulators */}
      <mesh position={[6, 18, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 1.5, 8]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <mesh position={[-6, 18, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 1.5, 8]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>

      {/* Voltage Label */}
      <Text
        position={[0, 28, 0]}
        fontSize={1.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.05}
        outlineColor="#000000"
      >
        {voltage}
      </Text>

      {/* Health Indicator */}
      {data && (
        <mesh position={[0, 22, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.2, 16]} />
          <meshStandardMaterial color={getTowerColor()} />
        </mesh>
      )}
    </group>
  );
};

export default TransmissionTower;