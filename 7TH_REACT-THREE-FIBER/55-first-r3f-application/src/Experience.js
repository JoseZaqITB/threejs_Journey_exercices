import { extend, useThree, useFrame } from "@react-three/fiber";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import { useRef } from "react";
import CustomObjects from "./CustomObjects";

extend({OrbitControls});

export default function Experience() {
    // vars
  const cubeRef = useRef();
  const shapesGroupRef = useRef();
  const { camera, gl } = useThree();
  // animation
  useFrame((state, delta) => {
    cubeRef.current.rotation.y += delta;
    //shapesGroupRef.current.rotation.y += delta;
  });
  return (
    <>
    <orbitControls args={[camera, gl.domElement]} />

    <directionalLight position={[1,2,3]} intensity={1}/>
    <ambientLight intensity={0.5}/>

      <group ref={shapesGroupRef}>
        <mesh ref={cubeRef} position-x={1.25}>
          <boxGeometry />
          <meshStandardMaterial color={"blue"} />
        </mesh>
        <mesh position-x={-1.25}>
          <sphereGeometry args={[0.5]} />
          <meshStandardMaterial color={"orange"} />
        </mesh>
      </group>

      <mesh rotation-x={-Math.PI * 0.5} position-y={-0.5}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color={"greenyellow"} />
      </mesh>

      <CustomObjects />
    </>
  );
}
