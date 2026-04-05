import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import ParticleField from "./ParticleField";
import CrownLogo3D from "./CrownLogo3D";

const HeroScene = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} intensity={1} color="#00CED1" />
          <pointLight position={[-5, -5, 5]} intensity={0.5} color="#00FFEE" />
          <spotLight
            position={[0, 10, 0]}
            angle={0.3}
            penumbra={1}
            intensity={1}
            color="#00CED1"
          />
          <fog attach="fog" args={["#080808", 8, 30]} />
          <Stars radius={50} depth={50} count={2000} factor={3} saturation={0} fade speed={1} />
          <ParticleField count={600} />
          <CrownLogo3D />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroScene;
