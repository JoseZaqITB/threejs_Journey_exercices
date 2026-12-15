import { useFrame, useThree } from "@react-three/fiber";
import {
  Sky,
  Environment,
  Lightformer,
  ContactShadows,
  RandomizedLight,
  AccumulativeShadows,
  SoftShadows,
  BakeShadows,
  useHelper,
  OrbitControls,
  Stage,
} from "@react-three/drei";
import { useEffect, useRef } from "react";
import { Perf } from "r3f-perf";
import * as THREE from "three";
import { useControls } from "leva";

export default function Experience() {
  // vars
  const cube = useRef();
  const directionalLight = useRef();
  // debug
  const debugObject = useControls({
    sunPosition: [1, 2, 3],
    environmentIntensity: { value: 3.5, min: 0, max: 12 },
    envMapHeight: { value: 7, min: 10, max: 100 },
    envMapRadius: { value: 20, min: 10, max: 1000 },
    envMapScale: { value: 100, min: 10, max: 1000 },
  });

  // set enviromentmap light
  const scene = useThree(({ scene }) => scene);
  useEffect(() => {
    scene.environmentIntensity = debugObject.environmentIntensity;
  }, [debugObject.environmentIntensity]);
  // helpers
  useHelper(directionalLight, THREE.DirectionalLightHelper, 1);
  // functions
  useFrame((state, delta) => {
    cube.current.rotation.y += delta * 0.2;
  });

  return (
    <>
      <color args={["ivory"]} attach={"background"} />
      <Perf position="top-left" />

      <OrbitControls makeDefault />
      {/* <BakeShadows /> */}
      {/* <SoftShadows size={ 25 } samples={ 30 } focus={ 0 }  /> */}
      {/* <AccumulativeShadows position={[0, -0.99, 0]} scale={10} frames={100} color="#316d39" opacity={0.8} temporal >
        <RandomizedLight intensity={4} position={[1,2,3]} radius={1} amount={8} ambient={0.5} bias={0.001}  /> 
      </AccumulativeShadows> */}
      {/* <ContactShadows
        position={[0, 0.0, 0]}
        color={"#6d5331"}
        opacity={0.5}
        scale={10}
        blur={0.8}
        resolution={128}
        frames={1}
      /> */}
      {/*  <directionalLight
        ref={directionalLight}
        position={debugObject.sunPosition}
        intensity={4.5}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={10}
        shadow-camera-near={1}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-camera-left={-5}
        shadow-camera-right={5}
      />
      <ambientLight intensity={1.5} /> */}
      {/* <Sky sunPosition={debugObject.sunPosition} /> */}
      {/* <Environment
        files={[
          "./environmentMaps/0/px.jpg",
          "./environmentMaps/0/nx.jpg",
          "./environmentMaps/0/py.jpg",
          "./environmentMaps/0/ny.jpg",
          "./environmentMaps/0/pz.jpg",
          "./environmentMaps/0/nz.jpg",
        ]}
        background
        environmentIntensity={3}
        ground={{
          height: debugObject.envMapHeight,
          radius: debugObject.envMapRadius,
          scale: debugObject.envMapScale,
        }}
      >
        <Lightformer
          intensity={10}
          position-z={-2}
          color={"red"}
          form={"ring"}
        />
      </Environment>

      <mesh position-x={-2} position-y={1}>
        <sphereGeometry />
        <meshStandardMaterial color="orange" />
      </mesh>

      <mesh ref={cube} position-x={2} position-y={1} scale={1.5}>
        <boxGeometry />
        <meshStandardMaterial color="mediumpurple" />
      </mesh> */}

      {/* <mesh position-y={-1} rotation-x={-Math.PI * 0.5} scale={10}>
        <planeGeometry />
        <meshStandardMaterial color="greenyellow" />
      </mesh> */}

      <Stage
        environment={"apartment"}
        intensity={0.5}
        shadows={{ type: "contact", blur: 3, opacity: 0.2 }}
      >
        <mesh position-x={-2} position-y={1}>
          <sphereGeometry />
          <meshStandardMaterial color="orange" />
        </mesh>

        <mesh ref={cube} position-x={2} position-y={1} scale={1.5}>
          <boxGeometry />
          <meshStandardMaterial color="mediumpurple" />
        </mesh>
      </Stage>
    </>
  );
}
