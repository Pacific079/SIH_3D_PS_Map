import React, { useState, useEffect } from 'react';
import { Text } from '@react-three/drei';

const CircuitBreaker = ({ position, id, data, onHover, onClick }) => {
  const [isClosed, setIsClosed] = useState(true);

  useEffect(() => {
    if (data && data.status) {
      setIsClosed(data.status === 'closed');
    }
  }, [data]);

  const getStatusColor = () => {
    if (!data) return '#48bb78';
    if (data.status === 'open') return '#e53e3e';
    if (data.health > 80) return '#48bb78';
    if (data.health > 60) return '#ecc94b';
    return '#f56565';
  };

  const handleClick = () => {
    setIsClosed(!isClosed);
    onClick && onClick(`Circuit Breaker ${id}`);
  };

  return (
    <group 
      position={position}
      onPointerOver={() => onHover && onHover(`Circuit Breaker ${id}`)}
      onPointerOut={() => onHover && onHover(null)}
      onClick={handleClick}
    >
      {/* Breaker Tank */}
      <mesh castShadow>
        <cylinderGeometry args={[2, 2, 8, 16]} />
        <meshStandardMaterial color="#4a5568" />
      </mesh>

      {/* Operating Mechanism */}
      <mesh position={[0, 4, 0]} castShadow>
        <boxGeometry args={[3, 1, 3]} />
        <meshStandardMaterial color="#2d3748" />
      </mesh>

      {/* Status Indicator */}
      <mesh position={[0, 5, 2]}>
        <cylinderGeometry args={[0.8, 0.8, 0.2, 16]} />
        <meshStandardMaterial color={getStatusColor()} />
      </mesh>

      {/* Moving Contact */}
      <mesh 
        position={[0, isClosed ? 1 : 3, 2.5]} 
        rotation={[isClosed ? 0 : Math.PI / 4, 0, 0]}
        castShadow
      >
        <boxGeometry args={[0.2, 4, 0.2]} />
        <meshStandardMaterial color="#ffd700" />
      </mesh>

      {/* Fixed Contact */}
      <mesh position={[0, 1, 2.5]} castShadow>
        <boxGeometry args={[0.5, 0.2, 0.2]} />
        <meshStandardMaterial color="#a0aec0" />
      </mesh>

      {/* Bushings */}
      <mesh position={[1.5, 4, 1.5]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 1.2, 8]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <mesh position={[-1.5, 4, 1.5]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 1.2, 8]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>

      {/* Labels */}
      <Text
        position={[0, 10, 0]}
        fontSize={0.8}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        {id.toUpperCase()}
      </Text>

      <Text
        position={[0, -5, 0]}
        fontSize={0.6}
        color={getStatusColor()}
        anchorX="center"
        anchorY="middle"
      >
        {isClosed ? 'CLOSED' : 'OPEN'}
      </Text>

      {data && (
        <Text
          position={[0, -6, 0]}
          fontSize={0.5}
          color="#ecc94b"
          anchorX="center"
          anchorY="middle"
        >
          {Math.round(data.current || 0)}A
        </Text>
      )}
    </group>
  );
};

export default CircuitBreaker;