import {
  OrbitControls,
  TransformControls,
  PivotControls,
  Html,
  Text,
  Float,
  MeshReflectorMaterial
} from "@react-three/drei";
import { useRef } from "react";

export default function Experience() {
  const cube = useRef();
  const sphere = useRef();
  return (
    <>
      <OrbitControls makeDefault />

      <directionalLight position={[1, 2, 3]} intensity={2.5} />
      <ambientLight intensity={0.5} />

      <PivotControls
        anchor={[0, 0, 0]}
        depthTest={false}
        axisColors={["#ff0000", "#00ff00", "#0000ff"]}
      >
        <mesh ref={sphere} position-x={-2}>
          <sphereGeometry />
          <meshStandardMaterial color="orange" />
          <Html
            position={[1, 1, 0]}
            wrapperClass="label"
            distanceFactor={4}
            center
            occlude={[cube, sphere]}
          >
            It's my Sphere :)
          </Html>
        </mesh>
      </PivotControls>

      <mesh ref={cube} position={[2, 0, 0]} scale={1.5}>
        <boxGeometry />
        <meshStandardMaterial color="mediumpurple" />
      </mesh>
      <TransformControls object={cube} />

      <mesh position-y={-1} rotation-x={-Math.PI * 0.5} scale={10}>
        <planeGeometry />
        {/* <meshStandardMaterial color="greenyellow" /> */}
        <MeshReflectorMaterial color={"greenyellow"} mirror={0.75} blur={ [1000,1000]} mixBlur={0} resolution={1024} />
      </mesh>

      <Float floatIntensity={2} speed={5} >
        <Text
          fontSize={0.5}
          maxWidth={2}
          color={"salmon"}
          font="./bangers-v20-latin-regular.woff"
          textAlign={"center"}
          position-y={2}
        >
          I love myself
        </Text>
      </Float>
    </>
  );
}
