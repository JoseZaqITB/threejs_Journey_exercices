import { OrbitControls } from "@react-three/drei";
import { Perf } from "r3f-perf";

import Model from "./Model";
import { Suspense } from "react";
import PlaceHolder from "./PlaceHolder";
import ModelV2 from "./ModelV2";
import Hamburger from "./Hambuger";
import Fox from "./Fox";

export default function Experience() {
  return (
    <>
      <Perf position="top-left" />

      <OrbitControls makeDefault />

      <directionalLight castShadow position={[1, 2, 3]} intensity={4.5} shadow-normalBias={0.03}  />
      <ambientLight intensity={1.5} />

      <mesh
        receiveShadow
        position-y={-1}
        rotation-x={-Math.PI * 0.5}
        scale={10}
      >
        <planeGeometry />
        <meshStandardMaterial color="greenyellow" />
      </mesh>

      <Suspense fallback={<PlaceHolder scale={[2,3,2]} position={[0,0.5,0]} />}>
        <Model />
      </Suspense>

       <Suspense fallback={<PlaceHolder scale={[2,3,2]} position={[-3,0.5,0]} />}>
        <ModelV2 />
        <Hamburger scale={0.1} position={[0,0.5,3]} />
        <Fox scale={0.05} position={[3,0,0]} />
      </Suspense>
      
    </>
  );
}
