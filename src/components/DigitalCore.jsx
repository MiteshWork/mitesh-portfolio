import React, { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export default function DigitalCore({ isMobile = false }) {
  const groupRef = useRef(null);
  const outerCoreRef = useRef(null);
  const wireCoreRef = useRef(null);
  const innerCoreRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);
  const innerLightRef = useRef(null);

  // Normalized pointer coordinates for smooth lerping
  const targetPointer = useRef({ x: 0, y: 0 });
  const currentPointer = useRef({ x: 0, y: 0 });
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    // Respect user's motion preferences
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotion.current = mql.matches;

    const handleMotionChange = (e) => {
      prefersReducedMotion.current = e.matches;
    };

    if (mql.addEventListener) {
      mql.addEventListener("change", handleMotionChange);
    } else {
      mql.addListener(handleMotionChange);
    }

    // Pointer movement tracking
    const handlePointerMove = (e) => {
      targetPointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handlePointerLeave = () => {
      targetPointer.current.x = 0;
      targetPointer.current.y = 0;
    };

    // On non-touch screens or primary pointer devices, listen for pointer movements
    if (!isMobile) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    }

    return () => {
      if (mql.removeEventListener) {
        mql.removeEventListener("change", handleMotionChange);
      } else {
        mql.removeListener(handleMotionChange);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [isMobile]);

  useFrame((state, delta) => {
    // If reduced motion is requested, settle gracefully at static rest pose
    if (prefersReducedMotion.current) {
      if (groupRef.current) {
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0, 0.05);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, 0, 0.05);
        groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.05);
      }
      return;
    }

    const t = state.clock.elapsedTime;

    // Smooth damp pointer coordinates
    currentPointer.current.x = THREE.MathUtils.lerp(
      currentPointer.current.x,
      targetPointer.current.x,
      0.04
    );
    currentPointer.current.y = THREE.MathUtils.lerp(
      currentPointer.current.y,
      targetPointer.current.y,
      0.04
    );

    // Subtle camera parallax based on mouse
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      currentPointer.current.x * 0.45,
      0.035
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      currentPointer.current.y * 0.35,
      0.035
    );
    state.camera.lookAt(0, 0, 0);

    if (groupRef.current) {
      // Base continuous slow yaw rotation influenced gently by horizontal mouse
      groupRef.current.rotation.y += delta * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -currentPointer.current.y * 0.25,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        currentPointer.current.x * 0.15,
        0.05
      );
    }

    // Outer faceted core rotation
    if (outerCoreRef.current) {
      outerCoreRef.current.rotation.y += delta * 0.08;
      outerCoreRef.current.rotation.x = Math.sin(t * 0.4) * 0.08;
    }

    // Wireframe lattice slight offset
    if (wireCoreRef.current) {
      wireCoreRef.current.rotation.y -= delta * 0.06;
      wireCoreRef.current.rotation.z += delta * 0.04;
    }

    // Inner glowing energy core: counter-rotates and pulses
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.25;
      innerCoreRef.current.rotation.x += delta * 0.18;
      const pulse = 1 + Math.sin(t * 2.2) * 0.08;
      innerCoreRef.current.scale.set(pulse, pulse, pulse);
    }

    // Modulate inner light pulse
    if (innerLightRef.current) {
      innerLightRef.current.intensity = 2.8 + Math.sin(t * 2.2) * 0.9;
    }

    // Independent orbital ring rotations
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.16;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += delta * 0.09;
    }
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={prefersReducedMotion.current ? 0 : 1.4}
        rotationIntensity={prefersReducedMotion.current ? 0 : 0.15}
        floatIntensity={prefersReducedMotion.current ? 0 : 0.4}
      >
        {/* ================= CENTRAL ENGINE CORE ================= */}
        
        {/* 1. Outer Faceted Polyhedron: Metallic dark obsidian with sharp architectural facets */}
        <mesh ref={outerCoreRef} scale={1.85}>
          <icosahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#0c0e17"
            emissive="#111326"
            emissiveIntensity={0.4}
            roughness={0.22}
            metalness={0.92}
            clearcoat={0.8}
            clearcoatRoughness={0.15}
            reflectivity={0.95}
            flatShading={true}
          />
        </mesh>

        {/* 2. Structural Wireframe Cage: Delicate precision data mesh */}
        <mesh ref={wireCoreRef} scale={2.12}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#818cf8"
            wireframe={true}
            transparent={true}
            opacity={0.12}
          />
        </mesh>

        {/* 3. Inner Energy Core: High-energy faceted octahedron */}
        <group ref={innerCoreRef} scale={0.95}>
          <mesh>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#312e81"
              emissive="#6366f1"
              emissiveIntensity={2.8}
              roughness={0.18}
              metalness={0.85}
              flatShading={true}
            />
          </mesh>
          {/* Internal crystalline diamond */}
          <mesh scale={0.45} rotation={[Math.PI / 4, 0, Math.PI / 4]}>
            <octahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color="#e0e7ff" />
          </mesh>
        </group>

        {/* Internal core point light radiating through facets */}
        <pointLight
          ref={innerLightRef}
          position={[0, 0, 0]}
          color="#818cf8"
          intensity={3.2}
          distance={8}
          decay={2}
        />

        {/* ================= ORBITAL RINGS & DATA PATHS ================= */}
        
        {/* Ring 1: Inner inclined orbital ring with satellite node */}
        <group rotation={[Math.PI / 3.5, 0, Math.PI / 6]}>
          <group ref={ring1Ref}>
            <mesh>
              <torusGeometry args={[2.55, 0.016, 12, 64]} />
              <meshStandardMaterial
                color="#475569"
                emissive="#6366f1"
                emissiveIntensity={0.25}
                metalness={0.95}
                roughness={0.2}
              />
            </mesh>
            {/* Satellite Data Node A */}
            <mesh position={[2.55, 0, 0]} scale={0.09}>
              <sphereGeometry args={[1, 12, 12]} />
              <meshStandardMaterial
                color="#c7d2fe"
                emissive="#818cf8"
                emissiveIntensity={3.5}
                roughness={0.2}
              />
            </mesh>
          </group>
        </group>

        {/* Ring 2: Counter-inclined middle orbital ring with dual nodes */}
        <group rotation={[-Math.PI / 3, Math.PI / 5, 0]}>
          <group ref={ring2Ref}>
            <mesh>
              <torusGeometry args={[3.1, 0.013, 12, 64]} />
              <meshStandardMaterial
                color="#334155"
                emissive="#4f46e5"
                emissiveIntensity={0.3}
                metalness={0.92}
                roughness={0.25}
              />
            </mesh>
            {/* Satellite Data Node B */}
            <mesh position={[-3.1, 0, 0]} scale={0.075}>
              <sphereGeometry args={[1, 12, 12]} />
              <meshStandardMaterial
                color="#e0e7ff"
                emissive="#6366f1"
                emissiveIntensity={4.0}
              />
            </mesh>
            {/* Satellite Data Node C */}
            <mesh position={[0, 3.1, 0]} scale={0.055}>
              <sphereGeometry args={[1, 12, 12]} />
              <meshStandardMaterial
                color="#a5b4fc"
                emissive="#818cf8"
                emissiveIntensity={3.0}
              />
            </mesh>
          </group>
        </group>

        {/* Ring 3: Outer perimeter orbital path with subtle metallic sheen */}
        <group rotation={[0.25, -Math.PI / 4, Math.PI / 3]}>
          <group ref={ring3Ref}>
            <mesh>
              <torusGeometry args={[3.65, 0.011, 12, 64]} />
              <meshStandardMaterial
                color="#1e293b"
                emissive="#4338ca"
                emissiveIntensity={0.2}
                metalness={0.95}
                roughness={0.3}
              />
            </mesh>
            {/* Satellite Data Node D */}
            <mesh position={[3.65 * 0.707, 3.65 * 0.707, 0]} scale={0.065}>
              <sphereGeometry args={[1, 12, 12]} />
              <meshStandardMaterial
                color="#c7d2fe"
                emissive="#818cf8"
                emissiveIntensity={3.2}
              />
            </mesh>
          </group>
        </group>

        {/* Ambient data dust motes - responsive count */}
        <Sparkles
          count={isMobile ? 18 : 50}
          scale={7.5}
          size={1.1}
          speed={prefersReducedMotion.current ? 0 : 0.3}
          color="#a5b4fc"
          opacity={0.65}
        />
      </Float>
    </group>
  );
}
