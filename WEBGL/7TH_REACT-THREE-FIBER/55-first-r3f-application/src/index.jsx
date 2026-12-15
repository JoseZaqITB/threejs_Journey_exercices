import { Canvas } from "@react-three/fiber";
import "./style.css";
import ReactDOM from "react-dom/client";
import Experience from "./Experience";
import * as THREE from "three";

const root = ReactDOM.createRoot(document.querySelector("#root"));

root.render(
  <Canvas
    dpr={ [1,2]} // clamp pixel ratio from 1 to 2
    gl={{
      outputColorSpace: THREE.SRGBColorSpace,
      toneMapping: THREE.ACESFilmicToneMapping,
    }}
    camera={{
      fov: 45,
      near: 0.2,
      far: 10,
      position: [1, 2, 3],
    }}
  >
    <Experience />
  </Canvas>
);
