import React from 'react';
import { Text } from '@react-three/drei';

const ControlRoom = ({ position, onHover, onClick }) => {
  return (
    <group 
      position={position}
      onPointerOver={() => onHover && onHover('Control Room')}
      onPointerOut={() => onHover && onHover(null)}
      onClick={() => onClick && onClick('Control Room')}
    >
      {/* Main Building */}
      <mesh castShadow>
        <boxGeometry args={[25, 12, 18]} />
        <meshStandardMaterial color="#34495e" />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 8, 0]} castShadow>
        <boxGeometry args={[26, 0.4, 19]} />
        <meshStandardMaterial color="#2c3e50" />
      </mesh>

      {/* Windows */}
      {[...Array(6)].map((_, i) => (
        <mesh key={i} position={[-12, 3, -8 + i * 3]} castShadow>
          <boxGeometry args={[0.1, 4, 2]} />
          <meshStandardMaterial color="#87CEEB" transparent opacity={0.7} />
        </mesh>
      ))}

      {/* Entrance */}
      <mesh position={[12, -4, 0]} castShadow>
        <boxGeometry args={[2, 6, 4]} />
        <meshStandardMaterial color="#7f8c8d" />
      </mesh>

      {/* SCADA Monitoring Glow */}
      <mesh position={[0, 3, 9]} castShadow>
        <boxGeometry args={[20, 6, 0.1]} />
        <meshStandardMaterial 
          color="#00b894"
          transparent
          opacity={0.3}
          emissive="#00b894"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Antenna */}
      <mesh position={[0, 12, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 3, 8]} />
        <meshStandardMaterial color="#bdc3c7" />
      </mesh>

      {/* Labels */}
      <Text
        position={[0, 15, 0]}
        fontSize={1.5}
        color="#00b894"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
        outlineWidth={0.03}
        outlineColor="#000000"
      >
        CONTROL ROOM
      </Text>

      <Text
        position={[0, -8, 0]}
        fontSize={0.8}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        SCADA • Protection • Control
      </Text>

      {/* Security Cameras */}
      <mesh position={[-13, 10, 8]} castShadow>
        <sphereGeometry args={[0.4, 8, 8]} />
        <meshStandardMaterial color="#2c3e50" />
      </mesh>
      <mesh position={[-13, 10, -8]} castShadow>
        <sphereGeometry args={[0.4, 8, 8]} />
        <meshStandardMaterial color="#2c3e50" />
      </mesh>
    </group>
  );
};

export default ControlRoom;