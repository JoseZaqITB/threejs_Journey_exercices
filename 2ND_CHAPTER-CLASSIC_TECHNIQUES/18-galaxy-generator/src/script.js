import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import GUI from "lil-gui";

/**
 * Base
 */
// Debug
const gui = new GUI();

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

/**
 * Galaxy Generator
 */
const parameters = {};
parameters.count = 10000;
parameters.size = 0.01;
parameters.radius = 5;
parameters.branches = 3;
parameters.spin = 2;
parameters.randomness = 0.1;
parameters.insideColor = new THREE.Color("#880000");
parameters.outsideColor = new THREE.Color("#001367");

let pointGeometry = null;
let pointMaterial = null;
let points = null;
const galaxyGenerator = () => {
  // Clear old Galaxy
  if (points != null) {
    pointGeometry.dispose();
    pointMaterial.dispose();
    scene.remove(points);
  }
  // Geometry
  pointGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(parameters.count * 3);
  const colors = new Float32Array(parameters.count * 3);

  for (let i = 0; i < positions.length; i ++) {
    const i3 = i * 3;
    // positions
    const branchAngle =
      ((i % parameters.branches) / parameters.branches) * Math.PI * 2;
    const radius = Math.random() * parameters.radius;
    const spin = parameters.spin * radius 
    const randomX =Math.pow(Math.random(), Math.E ) * parameters.randomness * (Math.random() > 0.5 ? 1 : -1)
    const randomY =Math.pow(Math.random(), Math.E ) * parameters.randomness * (Math.random() > 0.5 ? 1 : -1)
    const randomZ =Math.pow(Math.random(), Math.E ) * parameters.randomness * (Math.random() > 0.5 ? 1 : -1)
    positions[i3 + 0] = Math.sin(branchAngle + spin) * radius + randomX;
    positions[i3 + 1] = randomY;
    positions[i3 + 2] = Math.cos(branchAngle + spin) * radius + randomZ;
    // colors
    const alpha = (Math.log(radius / parameters.radius + 0.01) + 5) / 5
    const mixedColor = parameters.insideColor.clone().lerp(parameters.outsideColor, alpha)
    colors[i3] = mixedColor.r
    colors[i3 + 1] = mixedColor.g
    colors[i3 + 2] = mixedColor.b
  }
  pointGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  pointGeometry.setAttribute(
    "color",
    new THREE.BufferAttribute(colors, 3)
  );

  // Material
  pointMaterial = new THREE.PointsMaterial({
    size: parameters.size,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
  });

  // Points
  points = new THREE.Points(pointGeometry, pointMaterial);

  // Scene Adding
  scene.add(points);
};
/**
 * GU
 *  */
gui
  .add(parameters, "size")
  .min(0.01)
  .max(1)
  .step(0.01)
  .onFinishChange(galaxyGenerator);
gui
  .add(parameters, "count")
  .min(100)
  .max(100000)
  .step(100)
  .onFinishChange(galaxyGenerator);
gui
  .add(parameters, "radius")
  .min(1)
  .max(20)
  .step(1)
  .onFinishChange(galaxyGenerator);
gui
  .add(parameters, "branches")
  .min(2)
  .max(20)
  .step(1)
  .onFinishChange(galaxyGenerator);
  gui
  .add(parameters, "spin")
  .min(-5)
  .max(5)
  .step(1)
  .onFinishChange(galaxyGenerator);
  gui
  .add(parameters, "randomness")
  .min(0.1)
  .max(1)
  .step(0.1)
  .onFinishChange(galaxyGenerator);
   gui
  .addColor(parameters, "insideColor")
  .onFinishChange(galaxyGenerator);
  gui
  .addColor(parameters, "outsideColor")
  .onFinishChange(galaxyGenerator);

// calls
galaxyGenerator();

/**
 * Test cube
 */
/* const cube = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial()
)
scene.add(cube) */

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.x = 3;
camera.position.y = 3;
camera.position.z = 3;
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

/**
 * Animate
 */
const clock = new THREE.Clock();

const tick = () => {
  const elapsedTime = clock.getElapsedTime();

  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
