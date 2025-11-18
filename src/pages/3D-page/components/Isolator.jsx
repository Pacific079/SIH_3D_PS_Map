import React, { useState } from 'react';

const Isolator = ({ position, onHover, onClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(!isOpen);
    onClick && onClick('Isolator');
  };

  return (
    <group 
      position={position}
      onPointerOver={() => onHover && onHover('Isolator')}
      onPointerOut={() => onHover && onHover(null)}
      onClick={handleClick}
    >
      {/* Insulator Stack */}
      <mesh position={[0, 3, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.6, 6, 8]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>

      {/* Operating Mechanism */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.6, 0.8, 1.6]} />
        <meshStandardMaterial color="#4a5568" />
      </mesh>

      {/* Moving Blade */}
      <mesh 
        position={[isOpen ? 2 : 1, 5, 0]} 
        rotation={[0, 0, isOpen ? Math.PI/6 : 0]}
        castShadow
      >
        <boxGeometry args={[3, 0.2, 0.4]} />
        <meshStandardMaterial color="#a0aec0" />
      </mesh>

      {/* Fixed Contact */}
      <mesh position={[2, 5, 0]} castShadow>
        <boxGeometry args={[0.2, 0.6, 0.6]} />
        <meshStandardMaterial color="#ffd700" />
      </mesh>

      {/* Status Indicator */}
      <mesh position={[0, 7, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 16]} />
        <meshStandardMaterial color={isOpen ? '#e53e3e' : '#48bb78'} />
      </mesh>
    </group>
  );
};

export default Isolator;