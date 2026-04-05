import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

const CrownLogo3D = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
  });

  const tealMaterial = new THREE.MeshStandardMaterial({
    color: "#00CED1",
    emissive: "#00CED1",
    emissiveIntensity: 0.4,
    metalness: 0.8,
    roughness: 0.2,
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef}>
        {/* A/S Letters */}
        <Text
          fontSize={2.2}
          position={[-0.8, 0, 0]}
          material={tealMaterial}
          font="https://fonts.gstatic.com/s/playfairdisplay/v37/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKdFvXDXbtY.woff2"
        >
          A
        </Text>
        <Text
          fontSize={1.8}
          position={[0.9, -0.2, 0]}
          material={tealMaterial}
          font="https://fonts.gstatic.com/s/playfairdisplay/v37/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKdFvXDXbtY.woff2"
        >
          S
        </Text>

        {/* Crown - simple geometric */}
        <group position={[0.1, 1.8, 0]} scale={0.5}>
          {/* Crown base */}
          <mesh position={[0, -0.3, 0]}>
            <boxGeometry args={[3, 0.3, 0.3]} />
            <meshStandardMaterial color="#00CED1" emissive="#00CED1" emissiveIntensity={0.5} metalness={0.9} roughness={0.1} />
          </mesh>
          {/* Crown points */}
          {[-1, 0, 1].map((x, i) => (
            <mesh key={i} position={[x, 0.5, 0]}>
              <coneGeometry args={[0.2, 1, 4]} />
              <meshStandardMaterial color="#00CED1" emissive="#00CED1" emissiveIntensity={0.5} metalness={0.9} roughness={0.1} />
            </mesh>
          ))}
          {/* Crown jewels */}
          {[-1, 0, 1].map((x, i) => (
            <mesh key={`jewel-${i}`} position={[x, 1.05, 0]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color="#FFFFFF" emissive="#00FFEE" emissiveIntensity={1} />
            </mesh>
          ))}
        </group>

        {/* Glow ring */}
        <mesh position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.5, 2.7, 64]} />
          <meshStandardMaterial color="#00CED1" emissive="#00CED1" emissiveIntensity={0.3} transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Float>
  );
};

export default CrownLogo3D;
