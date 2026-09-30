import React, { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import DigitalCore from "./DigitalCore";

function PostProcessingEffects({ isMobile }) {
  // Skip heavy Bloom on mobile to preserve GPU fill rate and battery
  if (isMobile) {
    return null;
  }
  return (
    <EffectComposer disableNormalPass multisampling={0}>
      <Bloom
        luminanceThreshold={0.82}
        luminanceSmoothing={0.25}
        intensity={0.45}
        mipmapBlur={true}
      />
      <Vignette eskil={false} offset={0.15} darkness={0.65} />
    </EffectComposer>
  );
}

export default function HeroScene() {
  const [isMobile, setIsMobile] = useState(false);
  const [deviceDpr, setDeviceDpr] = useState(1);

  useEffect(() => {
    const evaluateDpr = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      const rawDpr = window.devicePixelRatio || 1;
      // Cap DPR: 1.25 on mobile, 1.75 on desktop to prevent wasteful high-res rasterization
      setDeviceDpr(Math.min(rawDpr, mobile ? 1.25 : 1.75));
    };

    evaluateDpr();
    window.addEventListener("resize", evaluateDpr, { passive: true });
    return () => window.removeEventListener("resize", evaluateDpr);
  }, []);

  return (
    <div className="hero-scene-container" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8.2], fov: 38 }}
        dpr={[1, deviceDpr]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        {/* Balanced Architectural Lighting Rig */}
        <ambientLight intensity={0.4} />

        {/* Crisp Key Light */}
        <directionalLight
          position={[4, 6, 4]}
          intensity={2.2}
          color="#f8fafc"
        />

        {/* Dramatic Rim / Silhouette Light */}
        <directionalLight
          position={[-5, -3, -3]}
          intensity={2.8}
          color="#4f46e5"
        />

        {/* Subtle Underside Fill */}
        <pointLight
          position={[0, -3.5, 3]}
          intensity={1.2}
          distance={10}
          color="#818cf8"
        />

        {/* Interactive 3D Digital Engine */}
        <Suspense fallback={null}>
          <DigitalCore isMobile={isMobile} />
        </Suspense>

        {/* Dynamic Post-processing based on viewport */}
        <Suspense fallback={null}>
          <PostProcessingEffects isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
