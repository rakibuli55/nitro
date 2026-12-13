"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

function Can({ url, spinRef }) {
  const idle = useRef(null);
  const { width, height } = useThree((state) => state.viewport);
  const { scene } = useLoader(GLTFLoader, url);

  // model Position based on device
  const lying = width > height;
  const scale = lying
    ? Math.min(width / 4.9, height / 2)
    : Math.min(width / 2, height / 4.9);

  useFrame(({ clock }) => {
    idle.current.rotation.y = Math.sin(clock.elapsedTime * 0.7) * 0.35;
  });

  return (
    <group scale={scale} rotation={[0, 0, lying ? -Math.PI / 2 : 0]}>
      <group ref={spinRef}>
        <group ref={idle}>
          <primitive key={url} object={scene} />
        </group>
      </group>
    </group>
  );
}

export default function Can3D({ url, preload, spinRef }) {
  // preload models
  useEffect(() => {
    preload.forEach((model) => useLoader.preload(GLTFLoader, model));
  }, [preload]);

  return (
    <Canvas
      camera={{ position: [0, 0, 30], fov: 10 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      resize={{ offsetSize: true }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 6]} intensity={2.5} />
      <directionalLight position={[-5, -2, 3]} intensity={1.2} />
      <directionalLight position={[0, 5, -4]} intensity={2} />
      <Suspense fallback={null}>
        <Can url={url} spinRef={spinRef} />
      </Suspense>
    </Canvas>
  );
}
