import { OrbitControls } from "@react-three/drei";
import { button, useControls } from "leva";
import { Perf } from "r3f-perf"

export default function Experience() {
  // debug stuff
  const debugObject = useControls("mainFolder", {
    showPerf: true,
    cubePositionX: 2,
    spherePositionZ: { value: 0, min: -5, max: 5, step: 0.1 },
    spherePositionXY: {
      value: { x: -2, y: 0 },
      joystick: "invertY", // to invert y axis ( y down by default )
    },
    cubeColor: "#ff0000",
    cubeVisible: true,
    myInterval: {
      value: [4, 10],
      min: 0,
      max: 10,
    },
    clickMe: button(() => console.log("oliwis")),
    options: { options: ["my", "him", "us"] },
  });

  const debugObjectNonUse = useControls("NoN Use", { isValid: false });

  return (
    <>
      { debugObject.showPerf && <Perf position="top-left" />}
      <OrbitControls makeDefault />

      <directionalLight position={[1, 2, 3]} intensity={4.5} />
      <ambientLight intensity={1.5} />

      <mesh
        position={[
          debugObject.spherePositionXY.x,
          debugObject.spherePositionXY.y,
          debugObject.spherePositionZ,
        ]}
      >
        <sphereGeometry args={[1, 10, 10]} />
        <meshStandardMaterial color="orange" />
      </mesh>

      <mesh
        position-x={debugObject.cubePositionX}
        scale={1.5}
        visible={debugObject.cubeVisible}
      >
        <boxGeometry />
        <meshStandardMaterial color={debugObject.cubeColor} />
      </mesh>

      <mesh position-y={-1} rotation-x={-Math.PI * 0.5} scale={10}>
        <planeGeometry />
        <meshStandardMaterial color="greenyellow" />
      </mesh>
    </>
  );
}
