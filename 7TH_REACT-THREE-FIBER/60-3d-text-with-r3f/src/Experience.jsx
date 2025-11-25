import {
  OrbitControls,
  Text3D,
  Center,
  useMatcapTexture,
} from "@react-three/drei";
import { Perf } from "r3f-perf";
import { useEffect, useState, useRef } from "react";
import { useFrame } from "@react-three/fiber";

// SECOND SOLUTION TO GEOMETRIES OPTIMIZATION
import * as THREE from "three";

const torusGeometry = new THREE.TorusGeometry();
const material = new THREE.MeshMatcapMaterial();

export default function Experience() {
  const donutGroup = useRef();
  const [matCapTxt] = useMatcapTexture("312D20_80675C_8B8C8B_85848C", 256);
  // FIRST SOLUTION TO GEOMETRIES OPTIMIZATION
  /* const [torusGeometry, setTorusGeometry] = useState();
    const [material, setMaterial] = useState(); */
  // SECOND SOLUTION TO GEOMETRIES OPTIMIZATION
  useEffect(() => {
    matCapTxt.colorSpace = THREE.SRGBColorSpace;
    matCapTxt.needsUpdate = true;

    material.matcap = matCapTxt;
    material.needsUpdate = true;
  }, []);
  
  useFrame((state, delta) => {
    donutGroup.current.children.forEach(
      (donut) => (donut.rotation.x += 0.5 * delta)
    );
  });

  return (
    <>
      <Perf position="top-left" />

      <OrbitControls makeDefault />

      {/* SECOND SOLUTION TO GEOMETRIES OPTIMIZATION */}
      {/* <torusGeometry ref={setTorusGeometry}/>
        <meshMatcapMaterial ref={setMaterial} matcap={matCapTxt}  /> */}

      <Center>
        <Text3D
          material={material}
          font={"./fonts/helvetiker_regular.typeface.json"}
          size={0.75}
          height={0.2}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.02}
          bevelSize={0.02}
          bevelOffset={0}
          bevelSegments={5}
        >
          Holi Boli
        </Text3D>
      </Center>
      <group ref={donutGroup}>
        {[...Array(100)].map((value, index) => (
          <mesh
            key={index}
            geometry={torusGeometry}
            material={material}
            position={[
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 10,
            ]}
            scale={0.2 + Math.random() * 0.2}
            rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}
          />
        ))}
      </group>
    </>
  );
}
