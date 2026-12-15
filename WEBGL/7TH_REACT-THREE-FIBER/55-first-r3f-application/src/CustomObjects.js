import * as THREE from "three";
import { useEffect, useRef, useMemo } from "react";

export default function CustomObjects() {
  const bufferRef = useRef();

  const verticesCount = 10 * 3;
  const count = verticesCount * 3;

  const positions = useMemo(() => {
    const positions = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i] = (Math.random() - 0.5) * 3;
    }
    return positions;
  }, []);

  useEffect(() => {
    bufferRef.current.computeVertexNormals();
  }, []);
  
  return (
    <mesh>
      <bufferGeometry ref={bufferRef}>
        <bufferAttribute
          attach={"attributes-position"}
          count={verticesCount}
          itemSize={3}
          array={positions}
        />
      </bufferGeometry>
      <meshStandardMaterial side={THREE.DoubleSide} color={"red"} />
    </mesh>
  );
}
